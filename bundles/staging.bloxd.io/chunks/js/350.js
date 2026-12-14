export const id = 350;
export const ids = [350];
export const modules = {
  54795: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => zQ,
      g: () => PQ,
      h: () => eQ,
      j: () => VY,
      n: () => iQ,
      q: () => yY,
      r: () => fQ
    });
    var lY = bY(54799),
      HY = bY(54805),
      vY = bY(54822);
    class qY {
      constructor(YY, QY, bY, lY) {
        this.state = YY, this.pos = QY, this.explicit = bY, this.view = lY, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(YY) {
        let QY = (0, vY.fb)(this.state).resolveInner(this.pos, -1);
        for (; QY && YY.indexOf(QY.name) < 0;) QY = QY.parent;
        return QY ? {
          from: QY.from,
          to: this.pos,
          text: this.state.sliceDoc(QY.from, this.pos),
          type: QY.type
        } : null
      }
      matchBefore(YY) {
        let QY = this.state.doc.lineAt(this.pos),
          bY = Math.max(QY.from, this.pos - 250),
          lY = QY.text.slice(bY - QY.from, this.pos - QY.from),
          HY = lY.search(fY(YY, !1));
        return HY < 0 ? null : {
          from: bY + HY,
          to: this.pos,
          text: lY.slice(HY)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(YY, QY, bY) {
        "abort" == YY && this.abortListeners && (this.abortListeners.push(QY), bY && bY.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function BY(YY) {
      let QY = Object.keys(YY).join(""),
        bY = /\w/.test(QY);
      return bY && (QY = QY.replace(/\w/g, "")), `[${bY?"\\w":""}${QY.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function VY(YY) {
      let QY = YY.map((YY => "string" == typeof YY ? {
          label: YY
        } : YY)),
        [bY, lY] = QY.every((YY => /^\w+$/.test(YY.label))) ? [/\w*$/, /\w+$/] : function(YY) {
          let QY = Object.create(null),
            bY = Object.create(null);
          for (let {
              label: HY
            }
            of YY) {
            QY[HY[0]] = !0;
            for (let YY = 1; YY < HY.length; YY++) bY[HY[YY]] = !0
          }
          let lY = BY(QY) + BY(bY) + "*$";
          return [new RegExp("^" + lY), new RegExp(lY)]
        }(QY);
      return YY => {
        let HY = YY.matchBefore(lY);
        return HY || YY.explicit ? {
          from: HY ? HY.from : YY.pos,
          options: QY,
          validFor: bY
        } : null
      }
    }

    function yY(YY, QY) {
      return bY => {
        for (let QY = (0, vY.fb)(bY.state).resolveInner(bY.pos, -1); QY; QY = QY.parent) {
          if (YY.indexOf(QY.name) > -1) return null;
          if (QY.type.isTop) break
        }
        return QY(bY)
      }
    }
    class pY {
      constructor(YY, QY, bY, lY) {
        this.completion = YY, this.source = QY, this.match = bY, this.score = lY
      }
    }

    function ZY(YY) {
      return YY.selection.main.from
    }

    function fY(YY, QY) {
      var bY;
      let {
        source: lY
      } = YY, HY = QY && "^" != lY[0], vY = "$" != lY[lY.length - 1];
      return HY || vY ? new RegExp(`${HY?"^":""}(?:${lY})${vY?"$":""}`, null !== (bY = YY.flags) && void 0 !== bY ? bY : YY.ignoreCase ? "i" : "") : YY
    }
    const CY = lY.d.define();

    function oY(YY, QY, bY, HY) {
      let {
        main: vY
      } = YY.selection, qY = bY - vY.from, BY = HY - vY.from;
      return {
        ...YY.changeByRange((VY => {
          if (VY != vY && bY != HY && YY.sliceDoc(VY.from + qY, VY.from + BY) != YY.sliceDoc(bY, HY)) return {
            range: VY
          };
          let yY = YY.toText(QY);
          return {
            changes: {
              from: VY.from + qY,
              to: HY == vY.from ? VY.to : VY.from + BY,
              insert: yY
            },
            range: lY.k.cursor(VY.from + qY + yY.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const FY = new WeakMap;

    function xY(YY) {
      if (!Array.isArray(YY)) return YY;
      let QY = FY.get(YY);
      return QY || FY.set(YY, QY = VY(YY)), QY
    }
    const KY = lY.F.define(),
      eY = lY.F.define();
    class DY {
      constructor(YY) {
        this.pattern = YY, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let QY = 0; QY < YY.length;) {
          let bY = (0, lY.O)(YY, QY),
            HY = (0, lY.Q)(bY);
          this.chars.push(bY);
          let vY = YY.slice(QY, QY + HY),
            qY = vY.toUpperCase();
          this.folded.push((0, lY.O)(qY == vY ? vY.toLowerCase() : qY, 0)), QY += HY
        }
        this.astral = YY.length != this.chars.length
      }
      ret(YY, QY) {
        return this.score = YY, this.matched = QY, this
      }
      match(YY) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (YY.length < this.pattern.length) return null;
        let {
          chars: QY,
          folded: bY,
          any: HY,
          precise: vY,
          byWord: qY
        } = this;
        if (1 == QY.length) {
          let HY = (0, lY.O)(YY, 0),
            vY = (0, lY.Q)(HY),
            qY = vY == YY.length ? 0 : -100;
          if (HY == QY[0]);
          else {
            if (HY != bY[0]) return null;
            qY += -200
          }
          return this.ret(qY, [0, vY])
        }
        let BY = YY.indexOf(this.pattern);
        if (0 == BY) return this.ret(YY.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let VY = QY.length,
          yY = 0;
        if (BY < 0) {
          for (let vY = 0, qY = Math.min(YY.length, 200); vY < qY && yY < VY;) {
            let qY = (0, lY.O)(YY, vY);
            qY != QY[yY] && qY != bY[yY] || (HY[yY++] = vY), vY += (0, lY.Q)(qY)
          }
          if (yY < VY) return null
        }
        let pY = 0,
          ZY = 0,
          fY = !1,
          CY = 0,
          oY = -1,
          FY = -1,
          xY = /[a-z]/.test(YY),
          KY = !0;
        for (let eY = 0, DY = Math.min(YY.length, 200), GY = 0; eY < DY && ZY < VY;) {
          let HY = (0, lY.O)(YY, eY);
          BY < 0 && (pY < VY && HY == QY[pY] && (vY[pY++] = eY), CY < VY && (HY == QY[CY] || HY == bY[CY] ? (0 == CY && (oY = eY), FY = eY + 1, CY++) : CY = 0));
          let yY, DY = HY < 255 ? HY >= 48 && HY <= 57 || HY >= 97 && HY <= 122 ? 2 : HY >= 65 && HY <= 90 ? 1 : 0 : (yY = (0, lY.$)(HY)) != yY.toLowerCase() ? 1 : yY != yY.toUpperCase() ? 2 : 0;
          (!eY || 1 == DY && xY || 0 == GY && 0 != DY) && (QY[ZY] == HY || bY[ZY] == HY && (fY = !0) ? qY[ZY++] = eY : qY.length && (KY = !1)), GY = DY, eY += (0, lY.Q)(HY)
        }
        return ZY == VY && 0 == qY[0] && KY ? this.result((fY ? -200 : 0) - 100, qY, YY) : CY == VY && 0 == oY ? this.ret(-200 - YY.length + (FY == YY.length ? 0 : -100), [0, FY]) : BY > -1 ? this.ret(-700 - YY.length, [BY, BY + this.pattern.length]) : CY == VY ? this.ret(-900 - YY.length, [oY, FY]) : ZY == VY ? this.result((fY ? -200 : 0) - 100 - 700 + (KY ? 0 : -1100), qY, YY) : 2 == QY.length ? null : this.result((HY[0] ? -700 : 0) - 200 - 1100, HY, YY)
      }
      result(YY, QY, bY) {
        let HY = [],
          vY = 0;
        for (let qY of QY) {
          let YY = qY + (this.astral ? (0, lY.Q)((0, lY.O)(bY, qY)) : 1);
          vY && HY[vY - 1] == qY ? HY[vY - 1] = YY : (HY[vY++] = qY, HY[vY++] = YY)
        }
        return this.ret(YY - bY.length, HY)
      }
    }
    class GY {
      constructor(YY) {
        this.pattern = YY, this.matched = [], this.score = 0, this.folded = YY.toLowerCase()
      }
      match(YY) {
        if (YY.length < this.pattern.length) return null;
        let QY = YY.slice(0, this.pattern.length),
          bY = QY == this.pattern ? 0 : QY.toLowerCase() == this.folded ? -200 : null;
        return null == bY ? null : (this.matched = [0, QY.length], this.score = bY + (YY.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const AY = lY.r.define({
      combine: YY => (0, lY.T)(YY, {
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
        positionInfo: mY,
        filterStrict: !1,
        compareCompletions: (YY, QY) => (YY.sortText || YY.label).localeCompare(QY.sortText || QY.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (YY, QY) => YY && QY,
        closeOnBlur: (YY, QY) => YY && QY,
        icons: (YY, QY) => YY && QY,
        tooltipClass: (YY, QY) => bY => LY(YY(bY), QY(bY)),
        optionClass: (YY, QY) => bY => LY(YY(bY), QY(bY)),
        addToOptions: (YY, QY) => YY.concat(QY),
        filterStrict: (YY, QY) => YY || QY
      })
    });

    function LY(YY, QY) {
      return YY ? QY ? YY + " " + QY : YY : QY
    }

    function mY(YY, QY, bY, lY, vY, qY) {
      let BY, VY, yY = YY.textDirection == HY.f.RTL,
        pY = yY,
        ZY = !1,
        fY = "top",
        CY = QY.left - vY.left,
        oY = vY.right - QY.right,
        FY = lY.right - lY.left,
        xY = lY.bottom - lY.top;
      if (pY && CY < Math.min(FY, oY) ? pY = !1 : !pY && oY < Math.min(FY, CY) && (pY = !0), FY <= (pY ? CY : oY)) BY = Math.max(vY.top, Math.min(bY.top, vY.bottom - xY)) - QY.top, VY = Math.min(400, pY ? CY : oY);
      else {
        ZY = !0, VY = Math.min(400, (yY ? QY.right : vY.right - QY.left) - 30);
        let YY = vY.bottom - QY.bottom;
        YY >= xY || YY > QY.top ? BY = bY.bottom - QY.top : (fY = "bottom", BY = QY.bottom - bY.top)
      }
      return {
        style: `${fY}: ${BY/((QY.bottom-QY.top)/qY.offsetHeight)}px; max-width: ${VY/((QY.right-QY.left)/qY.offsetWidth)}px`,
        class: "cm-completionInfo-" + (ZY ? yY ? "left-narrow" : "right-narrow" : pY ? "left" : "right")
      }
    }
    const PY = lY.F.define();

    function rY(YY, QY, bY) {
      if (YY <= bY) return {
        from: 0,
        to: YY
      };
      if (QY < 0 && (QY = 0), QY <= YY >> 1) {
        let YY = Math.floor(QY / bY);
        return {
          from: YY * bY,
          to: (YY + 1) * bY
        }
      }
      let lY = Math.floor((YY - QY) / bY);
      return {
        from: YY - (lY + 1) * bY,
        to: YY - lY * bY
      }
    }
    class jY {
      constructor(YY, QY, bY) {
        this.view = YY, this.stateField = QY, this.applyCompletion = bY, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: YY => this.placeInfo(YY),
          key: this
        }, this.space = null, this.currentClass = "";
        let lY = YY.state.field(QY),
          {
            options: HY,
            selected: vY
          } = lY.open,
          qY = YY.state.facet(AY);
        this.optionContent = function(YY) {
          let QY = YY.addToOptions.slice();
          return YY.icons && QY.push({
            render(YY) {
              let QY = document.createElement("div");
              return QY.classList.add("cm-completionIcon"), YY.type && QY.classList.add(...YY.type.split(/\s+/g).map((YY => "cm-completionIcon-" + YY))), QY.setAttribute("aria-hidden", "true"), QY
            },
            position: 20
          }), QY.push({
            render(YY, QY, bY, lY) {
              let HY = document.createElement("span");
              HY.className = "cm-completionLabel";
              let vY = YY.displayLabel || YY.label,
                qY = 0;
              for (let BY = 0; BY < lY.length;) {
                let YY = lY[BY++],
                  QY = lY[BY++];
                YY > qY && HY.appendChild(document.createTextNode(vY.slice(qY, YY)));
                let bY = HY.appendChild(document.createElement("span"));
                bY.appendChild(document.createTextNode(vY.slice(YY, QY))), bY.className = "cm-completionMatchedText", qY = QY
              }
              return qY < vY.length && HY.appendChild(document.createTextNode(vY.slice(qY))), HY
            },
            position: 50
          }, {
            render(YY) {
              if (!YY.detail) return null;
              let QY = document.createElement("span");
              return QY.className = "cm-completionDetail", QY.textContent = YY.detail, QY
            },
            position: 80
          }), QY.sort(((YY, QY) => YY.position - QY.position)).map((YY => YY.render))
        }(qY), this.optionClass = qY.optionClass, this.tooltipClass = qY.tooltipClass, this.range = rY(HY.length, vY, qY.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(YY.state), this.dom.addEventListener("mousedown", (bY => {
          let {
            options: lY
          } = YY.state.field(QY).open;
          for (let QY, HY = bY.target; HY && HY != this.dom; HY = HY.parentNode)
            if ("LI" == HY.nodeName && (QY = /-(\d+)$/.exec(HY.id)) && +QY[1] < lY.length) return this.applyCompletion(YY, lY[+QY[1]]), void bY.preventDefault();
          if (bY.target == this.list) {
            let QY = this.list.classList.contains("cm-completionListIncompleteTop") && bY.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && bY.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != QY && (YY.dispatch({
              effects: PY.of(QY)
            }), bY.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (QY => {
          let bY = YY.state.field(this.stateField, !1);
          bY && bY.tooltip && YY.state.facet(AY).closeOnBlur && QY.relatedTarget != YY.contentDOM && YY.dispatch({
            effects: eY.of(null)
          })
        })), this.showOptions(HY, lY.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(YY, QY) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(YY, QY, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(YY) {
        var QY;
        let bY = YY.state.field(this.stateField),
          lY = YY.startState.field(this.stateField);
        if (this.updateTooltipClass(YY.state), bY != lY) {
          let {
            options: HY,
            selected: vY,
            disabled: qY
          } = bY.open;
          lY.open && lY.open.options == HY || (this.range = rY(HY.length, vY, YY.state.facet(AY).maxRenderedOptions), this.showOptions(HY, bY.id)), this.updateSel(), qY != (null === (QY = lY.open) || void 0 === QY ? void 0 : QY.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!qY)
        }
      }
      updateTooltipClass(YY) {
        let QY = this.tooltipClass(YY);
        if (QY != this.currentClass) {
          for (let YY of this.currentClass.split(" ")) YY && this.dom.classList.remove(YY);
          for (let YY of QY.split(" ")) YY && this.dom.classList.add(YY);
          this.currentClass = QY
        }
      }
      positioned(YY) {
        this.space = YY, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let YY = this.view.state.field(this.stateField),
          QY = YY.open;
        (QY.selected > -1 && QY.selected < this.range.from || QY.selected >= this.range.to) && (this.range = rY(QY.options.length, QY.selected, this.view.state.facet(AY).maxRenderedOptions), this.showOptions(QY.options, YY.id));
        let bY = this.updateSelectedOption(QY.selected);
        if (bY) {
          this.destroyInfo();
          let {
            completion: lY
          } = QY.options[QY.selected], {
            info: vY
          } = lY;
          if (!vY) return;
          let qY = "string" === typeof vY ? document.createTextNode(vY) : vY(lY);
          if (!qY) return;
          "then" in qY ? qY.then((QY => {
            QY && this.view.state.field(this.stateField, !1) == YY && this.addInfoPane(QY, lY)
          })).catch((YY => (0, HY.X)(this.view.state, YY, "completion info"))) : (this.addInfoPane(qY, lY), bY.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(YY, QY) {
        this.destroyInfo();
        let bY = this.info = document.createElement("div");
        if (bY.className = "cm-tooltip cm-completionInfo", bY.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != YY.nodeType) bY.appendChild(YY), this.infoDestroy = null;
        else {
          let {
            dom: QY,
            destroy: lY
          } = YY;
          bY.appendChild(QY), this.infoDestroy = lY || null
        }
        this.dom.appendChild(bY), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(YY) {
        let QY = null;
        for (let bY = this.list.firstChild, lY = this.range.from; bY; bY = bY.nextSibling, lY++) "LI" == bY.nodeName && bY.id ? lY == YY ? bY.hasAttribute("aria-selected") || (bY.setAttribute("aria-selected", "true"), QY = bY) : bY.hasAttribute("aria-selected") && (bY.removeAttribute("aria-selected"), bY.removeAttribute("aria-describedby")) : lY--;
        return QY && function(YY, QY) {
          let bY = YY.getBoundingClientRect(),
            lY = QY.getBoundingClientRect(),
            HY = bY.height / YY.offsetHeight;
          lY.top < bY.top ? YY.scrollTop -= (bY.top - lY.top) / HY : lY.bottom > bY.bottom && (YY.scrollTop += (lY.bottom - bY.bottom) / HY)
        }(this.list, QY), QY
      }
      measureInfo() {
        let YY = this.dom.querySelector("[aria-selected]");
        if (!YY || !this.info) return null;
        let QY = this.dom.getBoundingClientRect(),
          bY = this.info.getBoundingClientRect(),
          lY = YY.getBoundingClientRect(),
          HY = this.space;
        if (!HY) {
          let YY = this.dom.ownerDocument.documentElement;
          HY = {
            left: 0,
            top: 0,
            right: YY.clientWidth,
            bottom: YY.clientHeight
          }
        }
        return lY.top > Math.min(HY.bottom, QY.bottom) - 10 || lY.bottom < Math.max(HY.top, QY.top) + 10 ? null : this.view.state.facet(AY).positionInfo(this.view, QY, lY, bY, HY, this.dom)
      }
      placeInfo(YY) {
        this.info && (YY ? (YY.style && (this.info.style.cssText = YY.style), this.info.className = "cm-tooltip cm-completionInfo " + (YY.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(YY, QY, bY) {
        const lY = document.createElement("ul");
        lY.id = QY, lY.setAttribute("role", "listbox"), lY.setAttribute("aria-expanded", "true"), lY.setAttribute("aria-label", this.view.state.phrase("Completions")), lY.addEventListener("mousedown", (YY => {
          YY.target == lY && YY.preventDefault()
        }));
        let HY = null;
        for (let vY = bY.from; vY < bY.to; vY++) {
          let {
            completion: qY,
            match: BY
          } = YY[vY], {
            section: VY
          } = qY;
          if (VY) {
            let YY = "string" == typeof VY ? VY : VY.name;
            if (YY != HY && (vY > bY.from || 0 == bY.from))
              if (HY = YY, "string" != typeof VY && VY.header) lY.appendChild(VY.header(VY));
              else {
                lY.appendChild(document.createElement("completion-section")).textContent = YY
              }
          }
          const yY = lY.appendChild(document.createElement("li"));
          yY.id = QY + "-" + vY, yY.setAttribute("role", "option");
          let pY = this.optionClass(qY);
          pY && (yY.className = pY);
          for (let YY of this.optionContent) {
            let QY = YY(qY, this.view.state, this.view, BY);
            QY && yY.appendChild(QY)
          }
        }
        return bY.from && lY.classList.add("cm-completionListIncompleteTop"), bY.to < YY.length && lY.classList.add("cm-completionListIncompleteBottom"), lY
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function cY(YY, QY) {
      return bY => new jY(bY, YY, QY)
    }

    function hY(YY) {
      return 100 * (YY.boost || 0) + (YY.apply ? 10 : 0) + (YY.info ? 5 : 0) + (YY.type ? 1 : 0)
    }
    class wY {
      constructor(YY, QY, bY, lY, HY, vY) {
        this.options = YY, this.attrs = QY, this.tooltip = bY, this.timestamp = lY, this.selected = HY, this.disabled = vY
      }
      setSelected(YY, QY) {
        return YY == this.selected || YY >= this.options.length ? this : new wY(this.options, iY(QY, YY), this.tooltip, this.timestamp, YY, this.disabled)
      }
      static build(YY, QY, bY, lY, HY, vY) {
        if (lY && !vY && YY.some((YY => YY.isPending))) return lY.setDisabled();
        let qY = function(YY, QY) {
          let bY = [],
            lY = null,
            HY = null,
            vY = YY => {
              bY.push(YY);
              let {
                section: QY
              } = YY.completion;
              if (QY) {
                lY || (lY = []);
                let YY = "string" == typeof QY ? QY : QY.name;
                lY.some((QY => QY.name == YY)) || lY.push("string" == typeof QY ? {
                  name: YY
                } : QY)
              }
            },
            qY = QY.facet(AY);
          for (let ZY of YY)
            if (ZY.hasResult()) {
              let YY = ZY.result.getMatch;
              if (!1 === ZY.result.filter)
                for (let QY of ZY.result.options) vY(new pY(QY, ZY.source, YY ? YY(QY) : [], 1e9 - bY.length));
              else {
                let bY, lY = QY.sliceDoc(ZY.from, ZY.to),
                  BY = qY.filterStrict ? new GY(lY) : new DY(lY);
                for (let QY of ZY.result.options)
                  if (bY = BY.match(QY.label)) {
                    let lY = QY.displayLabel ? YY ? YY(QY, bY.matched) : [] : bY.matched,
                      qY = bY.score + (QY.boost || 0);
                    if (vY(new pY(QY, ZY.source, lY, qY)), "object" == typeof QY.section && "dynamic" === QY.section.rank) {
                      let {
                        name: YY
                      } = QY.section;
                      HY || (HY = Object.create(null)), HY[YY] = Math.max(qY, HY[YY] || -1e9)
                    }
                  }
              }
            } if (lY) {
            let YY = Object.create(null),
              QY = 0,
              vY = (YY, QY) => ("dynamic" === YY.rank && "dynamic" === QY.rank ? HY[QY.name] - HY[YY.name] : 0) || ("number" == typeof YY.rank ? YY.rank : 1e9) - ("number" == typeof QY.rank ? QY.rank : 1e9) || (YY.name < QY.name ? -1 : 1);
            for (let bY of lY.sort(vY)) QY -= 1e5, YY[bY.name] = QY;
            for (let lY of bY) {
              let {
                section: QY
              } = lY.completion;
              QY && (lY.score += YY["string" == typeof QY ? QY : QY.name])
            }
          }
          let BY = [],
            VY = null,
            yY = qY.compareCompletions;
          for (let pY of bY.sort(((YY, QY) => QY.score - YY.score || yY(YY.completion, QY.completion)))) {
            let YY = pY.completion;
            !VY || VY.label != YY.label || VY.detail != YY.detail || null != VY.type && null != YY.type && VY.type != YY.type || VY.apply != YY.apply || VY.boost != YY.boost ? BY.push(pY) : hY(pY.completion) > hY(VY) && (BY[BY.length - 1] = pY), VY = pY.completion
          }
          return BY
        }(YY, QY);
        if (!qY.length) return lY && YY.some((YY => YY.isPending)) ? lY.setDisabled() : null;
        let BY = QY.facet(AY).selectOnOpen ? 0 : -1;
        if (lY && lY.selected != BY && -1 != lY.selected) {
          let YY = lY.options[lY.selected].completion;
          for (let QY = 0; QY < qY.length; QY++)
            if (qY[QY].completion == YY) {
              BY = QY;
              break
            }
        }
        return new wY(qY, iY(bY, BY), {
          pos: YY.reduce(((YY, QY) => QY.hasResult() ? Math.min(YY, QY.from) : YY), 1e8),
          create: IY,
          above: HY.aboveCursor
        }, lY ? lY.timestamp : Date.now(), BY, !1)
      }
      map(YY) {
        return new wY(this.options, this.attrs, {
          ...this.tooltip,
          pos: YY.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new wY(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class dY {
      constructor(YY, QY, bY) {
        this.active = YY, this.id = QY, this.open = bY
      }
      static start() {
        return new dY(uY, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(YY) {
        let {
          state: QY
        } = YY, bY = QY.facet(AY), lY = (bY.override || QY.languageDataAt("autocomplete", ZY(QY)).map(xY)).map((QY => (this.active.find((YY => YY.source == QY)) || new WY(QY, this.active.some((YY => 0 != YY.state)) ? 1 : 0)).update(YY, bY)));
        lY.length == this.active.length && lY.every(((YY, QY) => YY == this.active[QY])) && (lY = this.active);
        let HY = this.open,
          vY = YY.effects.some((YY => YY.is(EY)));
        HY && YY.docChanged && (HY = HY.map(YY.changes)), YY.selection || lY.some((QY => QY.hasResult() && YY.changes.touchesRange(QY.from, QY.to))) || ! function(YY, QY) {
          if (YY == QY) return !0;
          for (let bY = 0, lY = 0;;) {
            for (; bY < YY.length && !YY[bY].hasResult();) bY++;
            for (; lY < QY.length && !QY[lY].hasResult();) lY++;
            let HY = bY == YY.length,
              vY = lY == QY.length;
            if (HY || vY) return HY == vY;
            if (YY[bY++].result != QY[lY++].result) return !1
          }
        }(lY, this.active) || vY ? HY = wY.build(lY, QY, this.id, HY, bY, vY) : HY && HY.disabled && !lY.some((YY => YY.isPending)) && (HY = null), !HY && lY.every((YY => !YY.isPending)) && lY.some((YY => YY.hasResult())) && (lY = lY.map((YY => YY.hasResult() ? new WY(YY.source, 0) : YY)));
        for (let qY of YY.effects) qY.is(PY) && (HY = HY && HY.setSelected(qY.value, this.id));
        return lY == this.active && HY == this.open ? this : new dY(lY, this.id, HY)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? gY : zY
      }
    }
    const gY = {
        "aria-autocomplete": "list"
      },
      zY = {};

    function iY(YY, QY) {
      let bY = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": YY
      };
      return QY > -1 && (bY["aria-activedescendant"] = YY + "-" + QY), bY
    }
    const uY = [];

    function OY(YY, QY) {
      if (YY.isUserEvent("input.complete")) {
        let bY = YY.annotation(CY);
        if (bY && QY.activateOnCompletion(bY)) return 12
      }
      let bY = YY.isUserEvent("input.type");
      return bY && QY.activateOnTyping ? 5 : bY ? 1 : YY.isUserEvent("delete.backward") ? 2 : YY.selection ? 8 : YY.docChanged ? 16 : 0
    }
    class WY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = YY, this.state = QY, this.explicit = bY
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(YY, QY) {
        let bY = OY(YY, QY),
          lY = this;
        (8 & bY || 16 & bY && this.touches(YY)) && (lY = new WY(lY.source, 0)), 4 & bY && 0 == lY.state && (lY = new WY(this.source, 1)), lY = lY.updateFor(YY, bY);
        for (let HY of YY.effects)
          if (HY.is(KY)) lY = new WY(lY.source, 1, HY.value);
          else if (HY.is(eY)) lY = new WY(lY.source, 0);
        else if (HY.is(EY))
          for (let YY of HY.value) YY.source == lY.source && (lY = YY);
        return lY
      }
      updateFor(YY, QY) {
        return this.map(YY.changes)
      }
      map(YY) {
        return this
      }
      touches(YY) {
        return YY.changes.touchesRange(ZY(YY.state))
      }
    }
    class tY extends WY {
      constructor(YY, QY, bY, lY, HY, vY) {
        super(YY, 3, QY), this.limit = bY, this.result = lY, this.from = HY, this.to = vY
      }
      hasResult() {
        return !0
      }
      updateFor(YY, QY) {
        var bY;
        if (!(3 & QY)) return this.map(YY.changes);
        let lY = this.result;
        lY.map && !YY.changes.empty && (lY = lY.map(lY, YY.changes));
        let HY = YY.changes.mapPos(this.from),
          vY = YY.changes.mapPos(this.to, 1),
          BY = ZY(YY.state);
        if (BY > vY || !lY || 2 & QY && (ZY(YY.startState) == this.from || BY < this.limit)) return new WY(this.source, 4 & QY ? 1 : 0);
        let VY = YY.changes.mapPos(this.limit);
        return function(YY, QY, bY, lY) {
          if (!YY) return !1;
          let HY = QY.sliceDoc(bY, lY);
          return "function" == typeof YY ? YY(HY, bY, lY, QY) : fY(YY, !0).test(HY)
        }(lY.validFor, YY.state, HY, vY) ? new tY(this.source, this.explicit, VY, lY, HY, vY) : lY.update && (lY = lY.update(lY, HY, vY, new qY(YY.state, BY, !1))) ? new tY(this.source, this.explicit, VY, lY, lY.from, null !== (bY = lY.to) && void 0 !== bY ? bY : ZY(YY.state)) : new WY(this.source, 1, this.explicit)
      }
      map(YY) {
        if (YY.empty) return this;
        return (this.result.map ? this.result.map(this.result, YY) : this.result) ? new tY(this.source, this.explicit, YY.mapPos(this.limit), this.result, YY.mapPos(this.from), YY.mapPos(this.to, 1)) : new WY(this.source, 0)
      }
      touches(YY) {
        return YY.changes.touchesRange(this.from, this.to)
      }
    }
    const EY = lY.F.define({
        map: (YY, QY) => YY.map((YY => YY.map(QY)))
      }),
      UY = lY.G.define({
        create: () => dY.start(),
        update: (YY, QY) => YY.update(QY),
        provide: YY => [HY.fb.from(YY, (YY => YY.tooltip)), HY.i.contentAttributes.from(YY, (YY => YY.attrs))]
      });

    function NY(YY, QY) {
      const bY = QY.completion.apply || QY.completion.label;
      let lY = YY.state.field(UY).active.find((YY => YY.source == QY.source));
      return lY instanceof tY && ("string" == typeof bY ? YY.dispatch({
        ...oY(YY.state, bY, lY.from, lY.to),
        annotations: CY.of(QY.completion)
      }) : bY(YY, QY.completion, lY.from, lY.to), !0)
    }
    const IY = cY(UY, NY);

    function sY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return bY => {
        let lY = bY.state.field(UY, !1);
        if (!lY || !lY.open || lY.open.disabled || Date.now() - lY.open.timestamp < bY.state.facet(AY).interactionDelay) return !1;
        let vY, qY = 1;
        "page" == QY && (vY = (0, HY.D)(bY, lY.open.tooltip)) && (qY = Math.max(2, Math.floor(vY.dom.offsetHeight / vY.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: BY
        } = lY.open.options, VY = lY.open.selected > -1 ? lY.open.selected + qY * (YY ? 1 : -1) : YY ? 0 : BY - 1;
        return VY < 0 ? VY = "page" == QY ? 0 : BY - 1 : VY >= BY && (VY = "page" == QY ? BY - 1 : 0), bY.dispatch({
          effects: PY.of(VY)
        }), !0
      }
    }
    const nY = YY => !!YY.state.field(UY, !1) && (YY.dispatch({
      effects: KY.of(!0)
    }), !0);
    class MY {
      constructor(YY, QY) {
        this.active = YY, this.context = QY, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const aY = HY.p.fromClass(class {
        constructor(YY) {
          this.view = YY, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let QY of YY.state.field(UY).active) QY.isPending && this.startQuery(QY)
        }
        update(YY) {
          let QY = YY.state.field(UY),
            bY = YY.state.facet(AY);
          if (!YY.selectionSet && !YY.docChanged && YY.startState.field(UY) == QY) return;
          let lY = YY.transactions.some((YY => {
            let QY = OY(YY, bY);
            return 8 & QY || (YY.selection || YY.docChanged) && !(3 & QY)
          }));
          for (let BY = 0; BY < this.running.length; BY++) {
            let QY = this.running[BY];
            if (lY || QY.context.abortOnDocChange && YY.docChanged || QY.updates.length + YY.transactions.length > 50 && Date.now() - QY.time > 1e3) {
              for (let YY of QY.context.abortListeners) try {
                YY()
              } catch (qY) {
                (0, HY.X)(this.view.state, qY)
              }
              QY.context.abortListeners = null, this.running.splice(BY--, 1)
            } else QY.updates.push(...YY.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), YY.transactions.some((YY => YY.effects.some((YY => YY.is(KY))))) && (this.pendingStart = !0);
          let vY = this.pendingStart ? 50 : bY.activateOnTypingDelay;
          if (this.debounceUpdate = QY.active.some((YY => YY.isPending && !this.running.some((QY => QY.active.source == YY.source)))) ? setTimeout((() => this.startUpdate()), vY) : -1, 0 != this.composing)
            for (let HY of YY.transactions) HY.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && HY.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: YY
          } = this.view, QY = YY.field(UY);
          for (let bY of QY.active) bY.isPending && !this.running.some((YY => YY.active.source == bY.source)) && this.startQuery(bY);
          this.running.length && QY.open && QY.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(AY).updateSyncTime))
        }
        startQuery(YY) {
          let {
            state: QY
          } = this.view, bY = ZY(QY), lY = new qY(QY, bY, YY.explicit, this.view), vY = new MY(YY, lY);
          this.running.push(vY), Promise.resolve(YY.source(lY)).then((YY => {
            vY.context.aborted || (vY.done = YY || null, this.scheduleAccept())
          }), (YY => {
            this.view.dispatch({
              effects: eY.of(null)
            }), (0, HY.X)(this.view.state, YY)
          }))
        }
        scheduleAccept() {
          this.running.every((YY => void 0 !== YY.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(AY).updateSyncTime))
        }
        accept() {
          var YY;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let QY = [],
            bY = this.view.state.facet(AY),
            lY = this.view.state.field(UY);
          for (let HY = 0; HY < this.running.length; HY++) {
            let vY = this.running[HY];
            if (void 0 === vY.done) continue;
            if (this.running.splice(HY--, 1), vY.done) {
              let lY = ZY(vY.updates.length ? vY.updates[0].startState : this.view.state),
                HY = Math.min(lY, vY.done.from + (vY.active.explicit ? 0 : 1)),
                qY = new tY(vY.active.source, vY.active.explicit, HY, vY.done, vY.done.from, null !== (YY = vY.done.to) && void 0 !== YY ? YY : lY);
              for (let YY of vY.updates) qY = qY.update(YY, bY);
              if (qY.hasResult()) {
                QY.push(qY);
                continue
              }
            }
            let qY = lY.active.find((YY => YY.source == vY.active.source));
            if (qY && qY.isPending)
              if (null == vY.done) {
                let YY = new WY(vY.active.source, 0);
                for (let QY of vY.updates) YY = YY.update(QY, bY);
                YY.isPending || QY.push(YY)
              } else this.startQuery(qY)
          }(QY.length || lY.open && lY.open.disabled) && this.view.dispatch({
            effects: EY.of(QY)
          })
        }
      }, {
        eventHandlers: {
          blur(YY) {
            let QY = this.view.state.field(UY, !1);
            if (QY && QY.tooltip && this.view.state.facet(AY).closeOnBlur) {
              let bY = QY.open && (0, HY.D)(this.view, QY.open.tooltip);
              bY && bY.dom.contains(YY.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: eY.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: KY.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      XY = "object" == typeof navigator && /Win/.test(navigator.platform),
      TY = lY.v.highest(HY.i.domEventHandlers({
        keydown(YY, QY) {
          let bY = QY.state.field(UY, !1);
          if (!bY || !bY.open || bY.open.disabled || bY.open.selected < 0 || YY.key.length > 1 || YY.ctrlKey && (!XY || !YY.altKey) || YY.metaKey) return !1;
          let lY = bY.open.options[bY.open.selected],
            HY = bY.active.find((YY => YY.source == lY.source)),
            vY = lY.completion.commitCharacters || HY.result.commitCharacters;
          return vY && vY.indexOf(YY.key) > -1 && NY(QY, lY), !1
        }
      })),
      RY = HY.i.baseTheme({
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
    class SY {
      constructor(YY, QY, bY, lY) {
        this.field = YY, this.line = QY, this.from = bY, this.to = lY
      }
    }
    class JY {
      constructor(YY, QY, bY) {
        this.field = YY, this.from = QY, this.to = bY
      }
      map(YY) {
        let QY = YY.mapPos(this.from, -1, lY.t.TrackDel),
          bY = YY.mapPos(this.to, 1, lY.t.TrackDel);
        return null == QY || null == bY ? null : new JY(this.field, QY, bY)
      }
    }
    class kY {
      constructor(YY, QY) {
        this.lines = YY, this.fieldPositions = QY
      }
      instantiate(YY, QY) {
        let bY = [],
          lY = [QY],
          HY = YY.doc.lineAt(QY),
          qY = /^\s*/.exec(HY.text)[0];
        for (let VY of this.lines) {
          if (bY.length) {
            let bY = qY,
              HY = /^\t*/.exec(VY)[0].length;
            for (let QY = 0; QY < HY; QY++) bY += YY.facet(vY.V);
            lY.push(QY + bY.length - HY), VY = bY + VY.slice(HY)
          }
          bY.push(VY), QY += VY.length + 1
        }
        let BY = this.fieldPositions.map((YY => new JY(YY.field, lY[YY.line] + YY.from, lY[YY.line] + YY.to)));
        return {
          text: bY,
          TZ: BY
        }
      }
      static parse(YY) {
        let QY, bY = [],
          lY = [],
          HY = [];
        for (let vY of YY.split(/\r\n?|\n/)) {
          for (; QY = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(vY);) {
            let YY = QY[1] ? +QY[1] : null,
              qY = QY[2] || QY[3] || "",
              BY = -1,
              VY = qY.replace(/\\[{}]/g, (YY => YY[1]));
            for (let QY = 0; QY < bY.length; QY++)(null != YY ? bY[QY].seq == YY : VY && bY[QY].name == VY) && (BY = QY);
            if (BY < 0) {
              let QY = 0;
              for (; QY < bY.length && (null == YY || null != bY[QY].seq && bY[QY].seq < YY);) QY++;
              bY.splice(QY, 0, {
                seq: YY,
                name: VY
              }), BY = QY;
              for (let YY of HY) YY.field >= BY && YY.field++
            }
            for (let bY of HY)
              if (bY.line == lY.length && bY.from > QY.index) {
                let YY = QY[2] ? 3 + (QY[1] || "").length : 2;
                bY.from -= YY, bY.to -= YY
              } HY.push(new SY(BY, lY.length, QY.index, QY.index + VY.length)), vY = vY.slice(0, QY.index) + qY + vY.slice(QY.index + QY[0].length)
          }
          vY = vY.replace(/\\([{}])/g, ((YY, QY, bY) => {
            for (let vY of HY) vY.line == lY.length && vY.from > bY && (vY.from--, vY.to--);
            return QY
          })), lY.push(vY)
        }
        return new kY(lY, HY)
      }
    }
    let YQ = HY.d.widget({
        widget: new class extends HY.r {
          toDOM() {
            let YY = document.createElement("span");
            return YY.className = "cm-snippetFieldPosition", YY
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      QQ = HY.d.mark({
        class: "cm-snippetField"
      });
    class bQ {
      constructor(YY, QY) {
        this.TZ = YY, this.active = QY, this.deco = HY.d.set(YY.map((YY => (YY.from == YY.to ? YQ : QQ).range(YY.from, YY.to))), !0)
      }
      map(YY) {
        let QY = [];
        for (let bY of this.TZ) {
          let lY = bY.map(YY);
          if (!lY) return null;
          QY.push(lY)
        }
        return new bQ(QY, this.active)
      }
      selectionInsideField(YY) {
        return YY.TZ.every((YY => this.TZ.some((QY => QY.field == this.active && QY.from <= YY.from && QY.to >= YY.to))))
      }
    }
    const lQ = lY.F.define({
        map: (YY, QY) => YY && YY.map(QY)
      }),
      HQ = lY.F.define(),
      vQ = lY.G.define({
        create: () => null,
        update(YY, QY) {
          for (let bY of QY.effects) {
            if (bY.is(lQ)) return bY.value;
            if (bY.is(HQ) && YY) return new bQ(YY.TZ, bY.value)
          }
          return YY && QY.docChanged && (YY = YY.map(QY.changes)), YY && QY.selection && !YY.selectionInsideField(QY.selection) && (YY = null), YY
        },
        provide: YY => HY.i.cl.from(YY, (YY => YY ? YY.deco : HY.d.none))
      });

    function qQ(YY, QY) {
      return lY.k.create(YY.filter((YY => YY.field == QY)).map((YY => lY.k.range(YY.from, YY.to))))
    }

    function BQ(YY) {
      let QY = kY.parse(YY);
      return (YY, bY, HY, vY) => {
        let {
          text: qY,
          TZ: BY
        } = QY.instantiate(YY.state, HY), {
          main: VY
        } = YY.state.selection, yY = {
          changes: {
            from: HY,
            to: vY == VY.from ? VY.to : vY,
            insert: lY.H.of(qY)
          },
          scrollIntoView: !0,
          annotations: bY ? [CY.of(bY), lY.L.userEvent.of("input.complete")] : void 0
        };
        if (BY.length && (yY.selection = qQ(BY, 0)), BY.some((YY => YY.field > 0))) {
          let QY = new bQ(BY, 0),
            bY = yY.effects = [lQ.of(QY)];
          void 0 === YY.state.field(vQ, !1) && bY.push(lY.F.appendConfig.of([vQ, ZQ, CQ, RY]))
        }
        YY.dispatch(YY.state.update(yY))
      }
    }

    function VQ(YY) {
      return QY => {
        let {
          state: bY,
          dispatch: lY
        } = QY, HY = bY.field(vQ, !1);
        if (!HY || YY < 0 && 0 == HY.active) return !1;
        let vY = HY.active + YY,
          qY = YY > 0 && !HY.TZ.some((QY => QY.field == vY + YY));
        return lY(bY.update({
          selection: qQ(HY.TZ, vY),
          effects: lQ.of(qY ? null : new bQ(HY.TZ, vY)),
          scrollIntoView: !0
        })), !0
      }
    }
    const yQ = [{
        key: "Tab",
        run: VQ(1),
        shift: VQ(-1)
      }, {
        key: "Escape",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY;
          return !!QY.field(vQ, !1) && (bY(QY.update({
            effects: lQ.of(null)
          })), !0)
        }
      }],
      pQ = lY.r.define({
        combine: YY => YY.length ? YY[0] : yQ
      }),
      ZQ = lY.v.highest(HY.Q.compute([pQ], (YY => YY.facet(pQ))));

    function fQ(YY, QY) {
      return {
        ...QY,
        apply: BQ(YY)
      }
    }
    const CQ = HY.i.domEventHandlers({
      mousedown(YY, QY) {
        let bY, lY = QY.state.field(vQ, !1);
        if (!lY || null == (bY = QY.posAtCoords({
            x: YY.clientX,
            y: YY.clientY
          }))) return !1;
        let HY = lY.TZ.find((YY => YY.from <= bY && YY.to >= bY));
        return !(!HY || HY.field == lY.active) && (QY.dispatch({
          selection: qQ(lY.TZ, HY.field),
          effects: lQ.of(lY.TZ.some((YY => YY.field > HY.field)) ? new bQ(lY.TZ, HY.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const oQ = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      FQ = lY.F.define({
        map(YY, QY) {
          let bY = QY.mapPos(YY, -1, lY.t.TrackAfter);
          return null == bY ? void 0 : bY
        }
      }),
      xQ = new class extends lY.B {};
    xQ.startSide = 1, xQ.endSide = -1;
    const KQ = lY.G.define({
      create: () => lY.z.empty,
      update(YY, QY) {
        if (YY = YY.map(QY.changes), QY.selection) {
          let bY = QY.state.doc.lineAt(QY.selection.main.head);
          YY = YY.update({
            filter: YY => YY >= bY.from && YY <= bY.to
          })
        }
        for (let bY of QY.effects) bY.is(FQ) && (YY = YY.update({
          add: [xQ.range(bY.value, bY.value + 1)]
        }));
        return YY
      }
    });

    function eQ() {
      return [mQ, KQ]
    }
    const DQ = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function GQ(YY) {
      for (let QY = 0; QY < 16; QY += 2)
        if (DQ.charCodeAt(QY) == YY) return DQ.charAt(QY + 1);
      return (0, lY.$)(YY < 128 ? YY : YY + 1)
    }

    function AQ(YY, QY) {
      return YY.languageDataAt("closeBrackets", QY)[0] || oQ
    }
    const LQ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      mQ = HY.i.inputHandler.of(((YY, QY, bY, HY) => {
        if ((LQ ? YY.composing : YY.compositionStarted) || YY.state.readOnly) return !1;
        let vY = YY.state.selection.main;
        if (HY.length > 2 || 2 == HY.length && 1 == (0, lY.Q)((0, lY.O)(HY, 0)) || QY != vY.from || bY != vY.to) return !1;
        let qY = function(YY, QY) {
          let bY = AQ(YY, YY.selection.main.head),
            HY = bY.brackets || oQ.brackets;
          for (let vY of HY) {
            let qY = GQ((0, lY.O)(vY, 0));
            if (QY == vY) return qY == vY ? wQ(YY, vY, HY.indexOf(vY + vY + vY) > -1, bY) : cQ(YY, vY, qY, bY.before || oQ.before);
            if (QY == qY && rQ(YY, YY.selection.main.from)) return hQ(YY, vY, qY)
          }
          return null
        }(YY.state, HY);
        return !!qY && (YY.dispatch(qY), !0)
      })),
      PQ = [{
        key: "Backspace",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY;
          if (QY.readOnly) return !1;
          let HY = AQ(QY, QY.selection.main.head).brackets || oQ.brackets,
            vY = null,
            qY = QY.changeByRange((YY => {
              if (YY.empty) {
                let bY = function(YY, QY) {
                  let bY = YY.sliceString(QY - 2, QY);
                  return (0, lY.Q)((0, lY.O)(bY, 0)) == bY.length ? bY : bY.slice(1)
                }(QY.doc, YY.head);
                for (let vY of HY)
                  if (vY == bY && jQ(QY.doc, YY.head) == GQ((0, lY.O)(vY, 0))) return {
                    changes: {
                      from: YY.head - vY.length,
                      to: YY.head + vY.length
                    },
                    range: lY.k.cursor(YY.head - vY.length)
                  }
              }
              return {
                range: vY = YY
              }
            }));
          return vY || bY(QY.update(qY, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !vY
        }
      }];

    function rQ(YY, QY) {
      let bY = !1;
      return YY.field(KQ).between(0, YY.doc.length, (YY => {
        YY == QY && (bY = !0)
      })), bY
    }

    function jQ(YY, QY) {
      let bY = YY.sliceString(QY, QY + 2);
      return bY.slice(0, (0, lY.Q)((0, lY.O)(bY, 0)))
    }

    function cQ(YY, QY, bY, HY) {
      let vY = null,
        qY = YY.changeByRange((qY => {
          if (!qY.empty) return {
            changes: [{
              insert: QY,
              from: qY.from
            }, {
              insert: bY,
              from: qY.to
            }],
            effects: FQ.of(qY.to + QY.length),
            range: lY.k.range(qY.anchor + QY.length, qY.head + QY.length)
          };
          let BY = jQ(YY.doc, qY.head);
          return !BY || /\s/.test(BY) || HY.indexOf(BY) > -1 ? {
            changes: {
              insert: QY + bY,
              from: qY.head
            },
            effects: FQ.of(qY.head + QY.length),
            range: lY.k.cursor(qY.head + QY.length)
          } : {
            range: vY = qY
          }
        }));
      return vY ? null : YY.update(qY, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function hQ(YY, QY, bY) {
      let HY = null,
        vY = YY.changeByRange((QY => QY.empty && jQ(YY.doc, QY.head) == bY ? {
          changes: {
            from: QY.head,
            to: QY.head + bY.length,
            insert: bY
          },
          range: lY.k.cursor(QY.head + bY.length)
        } : HY = {
          range: QY
        }));
      return HY ? null : YY.update(vY, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function wQ(YY, QY, bY, HY) {
      let qY = HY.stringPrefixes || oQ.stringPrefixes,
        BY = null,
        VY = YY.changeByRange((HY => {
          if (!HY.empty) return {
            changes: [{
              insert: QY,
              from: HY.from
            }, {
              insert: QY,
              from: HY.to
            }],
            effects: FQ.of(HY.to + QY.length),
            range: lY.k.range(HY.anchor + QY.length, HY.head + QY.length)
          };
          let VY, yY = HY.head,
            pY = jQ(YY.doc, yY);
          if (pY == QY) {
            if (dQ(YY, yY)) return {
              changes: {
                insert: QY + QY,
                from: yY
              },
              effects: FQ.of(yY + QY.length),
              range: lY.k.cursor(yY + QY.length)
            };
            if (rQ(YY, yY)) {
              let HY = bY && YY.sliceDoc(yY, yY + 3 * QY.length) == QY + QY + QY ? QY + QY + QY : QY;
              return {
                changes: {
                  from: yY,
                  to: yY + HY.length,
                  insert: HY
                },
                range: lY.k.cursor(yY + HY.length)
              }
            }
          } else {
            if (bY && YY.sliceDoc(yY - 2 * QY.length, yY) == QY + QY && (VY = gQ(YY, yY - 2 * QY.length, qY)) > -1 && dQ(YY, VY)) return {
              changes: {
                insert: QY + QY + QY + QY,
                from: yY
              },
              effects: FQ.of(yY + QY.length),
              range: lY.k.cursor(yY + QY.length)
            };
            if (YY.charCategorizer(yY)(pY) != lY.h.Word && gQ(YY, yY, qY) > -1 && ! function(YY, QY, bY, lY) {
                let HY = (0, vY.fb)(YY).resolveInner(QY, -1),
                  qY = lY.reduce(((YY, QY) => Math.max(YY, QY.length)), 0);
                for (let vY = 0; vY < 5; vY++) {
                  let vY = YY.sliceDoc(HY.from, Math.min(HY.to, HY.from + bY.length + qY)),
                    BY = vY.indexOf(bY);
                  if (!BY || BY > -1 && lY.indexOf(vY.slice(0, BY)) > -1) {
                    let QY = HY.firstChild;
                    for (; QY && QY.from == HY.from && QY.to - QY.from > bY.length + BY;) {
                      if (YY.sliceDoc(QY.to - bY.length, QY.to) == bY) return !1;
                      QY = QY.firstChild
                    }
                    return !0
                  }
                  let VY = HY.to == QY && HY.parent;
                  if (!VY) break;
                  HY = VY
                }
                return !1
              }(YY, yY, QY, qY)) return {
              changes: {
                insert: QY + QY,
                from: yY
              },
              effects: FQ.of(yY + QY.length),
              range: lY.k.cursor(yY + QY.length)
            }
          }
          return {
            range: BY = HY
          }
        }));
      return BY ? null : YY.update(VY, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function dQ(YY, QY) {
      let bY = (0, vY.fb)(YY).resolveInner(QY + 1);
      return bY.parent && bY.from == QY
    }

    function gQ(YY, QY, bY) {
      let HY = YY.charCategorizer(QY);
      if (HY(YY.sliceDoc(QY - 1, QY)) != lY.h.Word) return QY;
      for (let vY of bY) {
        let bY = QY - vY.length;
        if (YY.sliceDoc(bY, QY) == vY && HY(YY.sliceDoc(bY - 1, bY)) != lY.h.Word) return bY
      }
      return -1
    }

    function zQ() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [TY, UY, AY.of(YY), aY, uQ, RY]
    }
    const iQ = [{
        key: "Ctrl-Space",
        run: nY
      }, {
        mac: "Alt-`",
        run: nY
      }, {
        mac: "Alt-i",
        run: nY
      }, {
        key: "Escape",
        run: YY => {
          let QY = YY.state.field(UY, !1);
          return !(!QY || !QY.active.some((YY => 0 != YY.state))) && (YY.dispatch({
            effects: eY.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: sY(!0)
      }, {
        key: "ArrowUp",
        run: sY(!1)
      }, {
        key: "PageDown",
        run: sY(!0, "page")
      }, {
        key: "PageUp",
        run: sY(!1, "page")
      }, {
        key: "Enter",
        run: YY => {
          let QY = YY.state.field(UY, !1);
          return !(YY.state.readOnly || !QY || !QY.open || QY.open.selected < 0 || QY.open.disabled || Date.now() - QY.open.timestamp < YY.state.facet(AY).interactionDelay) && NY(YY, QY.open.options[QY.open.selected])
        }
      }],
      uQ = lY.v.highest(HY.Q.computeN([AY], (YY => YY.facet(AY).defaultKeymap ? [iQ] : [])))
  },
  54944: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => yY,
      g: () => fY,
      j: () => pY,
      l: () => ZY
    });
    var lY = bY(54799);
    class HY {
      constructor(YY, QY, bY, lY) {
        this.origin = YY, this.changes = QY, this.effects = bY, this.clientID = lY
      }
    }
    class vY {
      constructor(YY, QY) {
        this.version = YY, this.unconfirmed = QY
      }
    }
    const qY = lY.r.define({
        combine(YY) {
          let QY = (0, lY.T)(YY, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: YY => YY
          });
          return null == QY.clientID && (QY.clientID = YY.length && YY[0].generatedID || ""), QY
        }
      }),
      BY = lY.d.define(),
      VY = lY.G.define({
        create: YY => new vY(YY.facet(qY).startVersion, []),
        update(YY, QY) {
          let bY = QY.annotation(BY);
          if (bY) return bY;
          let {
            sharedEffects: lY,
            clientID: VY
          } = QY.startState.facet(qY), yY = lY(QY);
          return yY.length || !QY.changes.empty ? new vY(YY.version, YY.unconfirmed.concat(new HY(QY, QY.changes, yY, VY))) : YY
        }
      });

    function yY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [VY, qY.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, YY))]
    }

    function pY(YY, QY) {
      let {
        version: bY,
        unconfirmed: yY
      } = YY.field(VY), {
        clientID: pY
      } = YY.facet(qY);
      bY += QY.length;
      let ZY = [],
        fY = null,
        CY = 0;
      for (let HY of QY) {
        let YY = CY < yY.length ? yY[CY] : null;
        YY && YY.clientID == HY.clientID ? (fY && (fY = fY.map(YY.changes, !0)), ZY = lY.F.mapEffects(ZY, HY.changes), CY++) : (ZY = lY.F.mapEffects(ZY, HY.changes), HY.effects && (ZY = ZY.concat(HY.effects)), fY = fY ? fY.compose(HY.changes) : HY.changes)
      }
      if (CY && (yY = yY.slice(CY)), yY.length && (fY && (yY = yY.map((YY => {
          let QY = YY.changes.map(fY);
          return fY = fY.map(YY.changes, !0), new HY(YY.origin, QY, lY.F.mapEffects(YY.effects, fY), pY)
        }))), ZY.length)) {
        let YY = yY.reduce(((YY, QY) => YY.compose(QY.changes)), lY.ChangeSet.empty(yY[0].changes.length));
        ZY = lY.F.mapEffects(ZY, YY)
      }
      return fY ? YY.update({
        changes: fY,
        effects: ZY,
        annotations: [lY.L.addToHistory.of(!1), lY.L.remote.of(!0), BY.of(new vY(bY, yY))],
        filter: !1
      }) : YY.update({
        annotations: [BY.of(new vY(bY, yY))]
      })
    }

    function ZY(YY) {
      return YY.field(VY).unconfirmed
    }

    function fY(YY) {
      return YY.field(VY).version
    }
  },
  54834: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => FQ
    });
    var lY = bY(54830);
    class HY {
      constructor(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
        let yY = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          pY = arguments.length > 10 ? arguments[10] : void 0;
        this.p = YY, this.stack = QY, this.state = bY, this.reducePos = lY, this.pos = HY, this.score = vY, this.buffer = qY, this.bufferBase = BY, this.curContext = VY, this.lookAhead = yY, this.parent = pY
      }
      toString() {
        return `[${this.stack.filter(((YY,QY)=>QY%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          lY = YY.parser.context;
        return new HY(YY, [], QY, bY, bY, 0, [], 0, lY ? new vY(lY, lY.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(YY, QY) {
        this.stack.push(this.state, QY, this.bufferBase + this.buffer.length), this.state = YY
      }
      reduce(YY) {
        var QY;
        let bY = YY >> 19,
          lY = 65535 & YY,
          {
            parser: HY
          } = this.p,
          vY = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          qY = HY.dynamicPrecedence(lY);
        if (qY && (this.score += qY), 0 == bY) return this.pushState(HY.getGoto(this.state, lY, !0), this.reducePos), lY < HY.minRepeatTerm && this.storeNode(lY, this.reducePos, this.reducePos, vY ? 8 : 4, !0), void this.reduceContext(lY, this.reducePos);
        let BY = this.stack.length - 3 * (bY - 1) - (262144 & YY ? 6 : 0),
          VY = BY ? this.stack[BY - 2] : this.p.TZ[0].from,
          yY = this.reducePos - VY;
        yY >= 2e3 && !(null === (QY = this.p.parser.nodeSet.types[lY]) || void 0 === QY ? void 0 : QY.isAnonymous) && (VY == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = yY) : this.p.lastBigReductionSize < yY && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = VY, this.p.lastBigReductionSize = yY));
        let pY = BY ? this.stack[BY - 1] : 0,
          ZY = this.bufferBase + this.buffer.length - pY;
        if (lY < HY.minRepeatTerm || 131072 & YY) {
          let YY = HY.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(lY, VY, YY, ZY + 4, !0)
        }
        if (262144 & YY) this.state = this.stack[BY];
        else {
          let YY = this.stack[BY - 3];
          this.state = HY.getGoto(YY, lY, !0)
        }
        for (; this.stack.length > BY;) this.stack.pop();
        this.reduceContext(lY, VY)
      }
      storeNode(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          HY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == YY && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let YY = this,
            lY = this.buffer.length;
          if (0 == lY && YY.parent && (lY = YY.bufferBase - YY.parent.bufferBase, YY = YY.parent), lY > 0 && 0 == YY.buffer[lY - 4] && YY.buffer[lY - 1] > -1) {
            if (QY == bY) return;
            if (YY.buffer[lY - 2] >= QY) return void(YY.buffer[lY - 2] = bY)
          }
        }
        if (HY && this.pos != bY) {
          let HY = this.buffer.length;
          if (HY > 0 && (0 != this.buffer[HY - 4] || this.buffer[HY - 1] < 0)) {
            let YY = !1;
            for (let QY = HY; QY > 0 && this.buffer[QY - 2] > bY; QY -= 4)
              if (this.buffer[QY - 1] >= 0) {
                YY = !0;
                break
              } if (YY)
              for (; HY > 0 && this.buffer[HY - 2] > bY;) this.buffer[HY] = this.buffer[HY - 4], this.buffer[HY + 1] = this.buffer[HY - 3], this.buffer[HY + 2] = this.buffer[HY - 2], this.buffer[HY + 3] = this.buffer[HY - 1], HY -= 4, lY > 4 && (lY -= 4)
          }
          this.buffer[HY] = YY, this.buffer[HY + 1] = QY, this.buffer[HY + 2] = bY, this.buffer[HY + 3] = lY
        } else this.buffer.push(YY, QY, bY, lY)
      }
      shift(YY, QY, bY, lY) {
        if (131072 & YY) this.pushState(65535 & YY, this.pos);
        else if (0 == (262144 & YY)) {
          let HY = YY,
            {
              parser: vY
            } = this.p;
          this.pos = lY;
          let qY = vY.stateFlag(HY, 1);
          !qY && (lY > bY || QY <= vY.maxNode) && (this.reducePos = lY), this.pushState(HY, qY ? bY : Math.min(bY, this.reducePos)), this.shiftContext(QY, bY), QY <= vY.maxNode && this.buffer.push(QY, bY, lY, 4)
        } else this.pos = lY, this.shiftContext(QY, bY), QY <= this.p.parser.maxNode && this.buffer.push(QY, bY, lY, 4)
      }
      apply(YY, QY, bY, lY) {
        65536 & YY ? this.reduce(YY) : this.shift(YY, QY, bY, lY)
      }
      useNode(YY, QY) {
        let bY = this.p.reused.length - 1;
        (bY < 0 || this.p.reused[bY] != YY) && (this.p.reused.push(YY), bY++);
        let lY = this.pos;
        this.reducePos = this.pos = lY + YY.length, this.pushState(QY, lY), this.buffer.push(bY, lY, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, YY, this, this.p.stream.reset(this.pos - YY.length)))
      }
      split() {
        let YY = this,
          QY = YY.buffer.length;
        for (; QY > 0 && YY.buffer[QY - 2] > YY.reducePos;) QY -= 4;
        let bY = YY.buffer.slice(QY),
          lY = YY.bufferBase + QY;
        for (; YY && lY == YY.bufferBase;) YY = YY.parent;
        return new HY(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, bY, lY, this.curContext, this.lookAhead, YY)
      }
      recoverByDelete(YY, QY) {
        let bY = YY <= this.p.parser.maxNode;
        bY && this.storeNode(YY, this.pos, QY, 4), this.storeNode(0, this.pos, QY, bY ? 8 : 4), this.pos = this.reducePos = QY, this.score -= 190
      }
      canShift(YY) {
        for (let QY = new qY(this);;) {
          let bY = this.p.parser.stateSlot(QY.state, 4) || this.p.parser.hasAction(QY.state, YY);
          if (0 == bY) return !1;
          if (0 == (65536 & bY)) return !0;
          QY.reduce(bY)
        }
      }
      recoverByInsert(YY) {
        if (this.stack.length >= 300) return [];
        let QY = this.p.parser.nextStates(this.state);
        if (QY.length > 8 || this.stack.length >= 120) {
          let bY = [];
          for (let lY, HY = 0; HY < QY.length; HY += 2)(lY = QY[HY + 1]) != this.state && this.p.parser.hasAction(lY, YY) && bY.push(QY[HY], lY);
          if (this.stack.length < 120)
            for (let YY = 0; bY.length < 8 && YY < QY.length; YY += 2) {
              let lY = QY[YY + 1];
              bY.some(((YY, QY) => 1 & QY && YY == lY)) || bY.push(QY[YY], lY)
            }
          QY = bY
        }
        let bY = [];
        for (let lY = 0; lY < QY.length && bY.length < 4; lY += 2) {
          let YY = QY[lY + 1];
          if (YY == this.state) continue;
          let HY = this.split();
          HY.pushState(YY, this.pos), HY.storeNode(0, HY.pos, HY.pos, 4, !0), HY.shiftContext(QY[lY], this.pos), HY.reducePos = this.pos, HY.score -= 200, bY.push(HY)
        }
        return bY
      }
      forceReduce() {
        let {
          parser: YY
        } = this.p, QY = YY.stateSlot(this.state, 5);
        if (0 == (65536 & QY)) return !1;
        if (!YY.validAction(this.state, QY)) {
          let bY = QY >> 19,
            lY = 65535 & QY,
            HY = this.stack.length - 3 * bY;
          if (HY < 0 || YY.getGoto(this.stack[HY], lY, !1) < 0) {
            let YY = this.findForcedReduction();
            if (null == YY) return !1;
            QY = YY
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(QY), !0
      }
      findForcedReduction() {
        let {
          parser: YY
        } = this.p, QY = [], bY = (lY, HY) => {
          if (!QY.includes(lY)) return QY.push(lY), YY.allActions(lY, (QY => {
            if (393216 & QY);
            else if (65536 & QY) {
              let bY = (QY >> 19) - HY;
              if (bY > 1) {
                let lY = 65535 & QY,
                  HY = this.stack.length - 3 * bY;
                if (HY >= 0 && YY.getGoto(this.stack[HY], lY, !1) >= 0) return bY << 19 | 65536 | lY
              }
            } else {
              let YY = bY(QY, HY + 1);
              if (null != YY) return YY
            }
          }))
        };
        return bY(this.state, 0)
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
          parser: YY
        } = this.p;
        return 65535 == YY.data[YY.stateSlot(this.state, 1)] && !YY.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(YY) {
        if (this.state != YY.state || this.stack.length != YY.stack.length) return !1;
        for (let QY = 0; QY < this.stack.length; QY += 3)
          if (this.stack[QY] != YY.stack[QY]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(YY) {
        return this.p.parser.dialect.flags[YY]
      }
      shiftContext(YY, QY) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, YY, this, this.p.stream.reset(QY)))
      }
      reduceContext(YY, QY) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, YY, this, this.p.stream.reset(QY)))
      }
      emitContext() {
        let YY = this.buffer.length - 1;
        (YY < 0 || -3 != this.buffer[YY]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let YY = this.buffer.length - 1;
        (YY < 0 || -4 != this.buffer[YY]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(YY) {
        if (YY != this.curContext.context) {
          let QY = new vY(this.curContext.tracker, YY);
          QY.hash != this.curContext.hash && this.emitContext(), this.curContext = QY
        }
      }
      setLookAhead(YY) {
        return !(YY <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = YY, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class vY {
      constructor(YY, QY) {
        this.tracker = YY, this.context = QY, this.hash = YY.strict ? YY.hash(QY) : 0
      }
    }
    class qY {
      constructor(YY) {
        this.start = YY, this.state = YY.state, this.stack = YY.stack, this.base = this.stack.length
      }
      reduce(YY) {
        let QY = 65535 & YY,
          bY = YY >> 19;
        0 == bY ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (bY - 1);
        let lY = this.start.p.parser.getGoto(this.stack[this.base - 3], QY, !0);
        this.state = lY
      }
    }
    class BY {
      constructor(YY, QY, bY) {
        this.stack = YY, this.pos = QY, this.index = bY, this.buffer = YY.buffer, 0 == this.index && this.maybeNext()
      }
      static create(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY.bufferBase + YY.buffer.length;
        return new BY(YY, QY, QY - YY.bufferBase)
      }
      maybeNext() {
        let YY = this.stack.parent;
        null != YY && (this.index = this.stack.bufferBase - YY.bufferBase, this.stack = YY, this.buffer = YY.buffer)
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
        return new BY(this.stack, this.pos, this.index)
      }
    }

    function VY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof YY) return YY;
      let bY = null;
      for (let lY = 0, HY = 0; lY < YY.length;) {
        let vY = 0;
        for (;;) {
          let QY = YY.charCodeAt(lY++),
            bY = !1;
          if (126 == QY) {
            vY = 65535;
            break
          }
          QY >= 92 && QY--, QY >= 34 && QY--;
          let HY = QY - 32;
          if (HY >= 46 && (HY -= 46, bY = !0), vY += HY, bY) break;
          vY *= 46
        }
        bY ? bY[HY++] = vY : bY = new QY(vY)
      }
      return bY
    }
    class yY {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const pY = new yY;
    class ZY {
      constructor(YY, QY) {
        this.input = YY, this.TZ = QY, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = pY, this.rangeIndex = 0, this.pos = this.chunkPos = QY[0].from, this.range = QY[0], this.end = QY[QY.length - 1].to, this.readNext()
      }
      resolveOffset(YY, QY) {
        let bY = this.range,
          lY = this.rangeIndex,
          HY = this.pos + YY;
        for (; HY < bY.from;) {
          if (!lY) return null;
          let YY = this.TZ[--lY];
          HY -= bY.from - YY.to, bY = YY
        }
        for (; QY < 0 ? HY > bY.to : HY >= bY.to;) {
          if (lY == this.TZ.length - 1) return null;
          let YY = this.TZ[++lY];
          HY += YY.from - bY.to, bY = YY
        }
        return HY
      }
      clipPos(YY) {
        if (YY >= this.range.from && YY < this.range.to) return YY;
        for (let QY of this.TZ)
          if (QY.to > YY) return Math.max(YY, QY.from);
        return this.end
      }
      peek(YY) {
        let QY, bY, lY = this.chunkOff + YY;
        if (lY >= 0 && lY < this.chunk.length) QY = this.pos + YY, bY = this.chunk.charCodeAt(lY);
        else {
          let lY = this.resolveOffset(YY, 1);
          if (null == lY) return -1;
          if (QY = lY, QY >= this.chunk2Pos && QY < this.chunk2Pos + this.chunk2.length) bY = this.chunk2.charCodeAt(QY - this.chunk2Pos);
          else {
            let YY = this.rangeIndex,
              lY = this.range;
            for (; lY.to <= QY;) lY = this.TZ[++YY];
            this.chunk2 = this.input.chunk(this.chunk2Pos = QY), QY + this.chunk2.length > lY.to && (this.chunk2 = this.chunk2.slice(0, lY.to - QY)), bY = this.chunk2.charCodeAt(0)
          }
        }
        return QY >= this.token.lookAhead && (this.token.lookAhead = QY + 1), bY
      }
      acceptToken(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = QY ? this.resolveOffset(QY, -1) : this.pos;
        if (null == bY || bY < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = YY, this.token.end = bY
      }
      acceptTokenTo(YY, QY) {
        this.token.value = YY, this.token.end = QY
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: YY,
            chunkPos: QY
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = YY, this.chunk2Pos = QY, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let YY = this.input.chunk(this.pos),
            QY = this.pos + YY.length;
          this.chunk = QY > this.range.to ? YY.slice(0, this.range.to - this.pos) : YY, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += YY; this.pos + YY >= this.range.to;) {
          if (this.rangeIndex == this.TZ.length - 1) return this.setDone();
          YY -= this.range.to - this.pos, this.range = this.TZ[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += YY, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.TZ[this.rangeIndex = this.TZ.length - 1], this.chunk = "", this.next = -1
      }
      reset(YY, QY) {
        if (QY ? (this.token = QY, QY.start = YY, QY.lookAhead = YY + 1, QY.value = QY.extended = -1) : this.token = pY, this.pos != YY) {
          if (this.pos = YY, YY == this.end) return this.setDone(), this;
          for (; YY < this.range.from;) this.range = this.TZ[--this.rangeIndex];
          for (; YY >= this.range.to;) this.range = this.TZ[++this.rangeIndex];
          YY >= this.chunkPos && YY < this.chunkPos + this.chunk.length ? this.chunkOff = YY - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(YY, QY) {
        if (YY >= this.chunkPos && QY <= this.chunkPos + this.chunk.length) return this.chunk.slice(YY - this.chunkPos, QY - this.chunkPos);
        if (YY >= this.chunk2Pos && QY <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(YY - this.chunk2Pos, QY - this.chunk2Pos);
        if (YY >= this.range.from && QY <= this.range.to) return this.input.read(YY, QY);
        let bY = "";
        for (let lY of this.TZ) {
          if (lY.from >= QY) break;
          lY.to > YY && (bY += this.input.read(Math.max(lY.from, YY), Math.min(lY.to, QY)))
        }
        return bY
      }
    }
    class fY {
      constructor(YY, QY) {
        this.data = YY, this.id = QY
      }
      token(YY, QY) {
        let {
          parser: bY
        } = QY.p;
        FY(this.data, YY, QY, this.id, bY.data, bY.tokenPrecTable)
      }
    }
    fY.prototype.contextual = fY.prototype.fallback = fY.prototype.extend = !1;
    class CY {
      constructor(YY, QY, bY) {
        this.precTable = QY, this.elseToken = bY, this.data = "string" == typeof YY ? VY(YY) : YY
      }
      token(YY, QY) {
        let bY = YY.pos,
          lY = 0;
        for (;;) {
          let bY = YY.next < 0,
            HY = YY.resolveOffset(1, 1);
          if (FY(this.data, YY, QY, 0, this.data, this.precTable), YY.token.value > -1) break;
          if (null == this.elseToken) return;
          if (bY || lY++, null == HY) break;
          YY.reset(HY, YY.token)
        }
        lY && (YY.reset(bY, YY.token), YY.acceptToken(this.elseToken, lY))
      }
    }
    CY.prototype.contextual = fY.prototype.fallback = fY.prototype.extend = !1;
    class oY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = YY, this.contextual = !!QY.contextual, this.fallback = !!QY.fallback, this.extend = !!QY.extend
      }
    }

    function FY(YY, QY, bY, lY, HY, vY) {
      let qY = 0,
        BY = 1 << lY,
        {
          dialect: VY
        } = bY.p.parser;
      YY: for (; 0 != (BY & YY[qY]);) {
        let bY = YY[qY + 1];
        for (let ZY = qY + 3; ZY < bY; ZY += 2)
          if ((YY[ZY + 1] & BY) > 0) {
            let bY = YY[ZY];
            if (VY.allows(bY) && (-1 == QY.token.value || QY.token.value == bY || KY(bY, QY.token.value, HY, vY))) {
              QY.acceptToken(bY);
              break
            }
          } let lY = QY.next,
          yY = 0,
          pY = YY[qY + 2];
        if (!(QY.next < 0 && pY > yY && 65535 == YY[bY + 3 * pY - 3])) {
          for (; yY < pY;) {
            let HY = yY + pY >> 1,
              vY = bY + HY + (HY << 1),
              BY = YY[vY],
              VY = YY[vY + 1] || 65536;
            if (lY < BY) pY = HY;
            else {
              if (!(lY >= VY)) {
                qY = YY[vY + 2], QY.advance();
                continue YY
              }
              yY = HY + 1
            }
          }
          break
        }
        qY = YY[bY + 3 * pY - 1]
      }
    }

    function xY(YY, QY, bY) {
      for (let lY, HY = QY; 65535 != (lY = YY[HY]); HY++)
        if (lY == bY) return HY - QY;
      return -1
    }

    function KY(YY, QY, bY, lY) {
      let HY = xY(bY, lY, QY);
      return HY < 0 || xY(bY, lY, YY) < HY
    }
    const eY = "undefined" != typeof process && {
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
    let DY = null;

    function GY(YY, QY, bY) {
      let HY = YY.cursor(lY.h.IncludeAnonymous);
      for (HY.moveTo(QY);;)
        if (!(bY < 0 ? HY.childBefore(QY) : HY.childAfter(QY)))
          for (;;) {
            if ((bY < 0 ? HY.to < QY : HY.from > QY) && !HY.type.isError) return bY < 0 ? Math.max(0, Math.min(HY.to - 1, QY - 25)) : Math.min(YY.length, Math.max(HY.from + 1, QY + 25));
            if (bY < 0 ? HY.prevSibling() : HY.nextSibling()) break;
            if (!HY.parent()) return bY < 0 ? 0 : YY.length
          }
    }
    class AY {
      constructor(YY, QY) {
        this.fragments = YY, this.nodeSet = QY, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let YY = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (YY) {
          for (this.safeFrom = YY.openStart ? GY(YY.tree, YY.from + YY.offset, 1) - YY.offset : YY.from, this.safeTo = YY.openEnd ? GY(YY.tree, YY.to + YY.offset, -1) - YY.offset : YY.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(YY.tree), this.start.push(-YY.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(YY) {
        if (YY < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= YY;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let QY = this.trees.length - 1;
          if (QY < 0) return this.nextFragment(), null;
          let bY = this.trees[QY],
            HY = this.index[QY];
          if (HY == bY.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let vY = bY.children[HY],
            qY = this.start[QY] + bY.positions[HY];
          if (qY > YY) return this.nextStart = qY, null;
          if (vY instanceof lY.D) {
            if (qY == YY) {
              if (qY < this.safeFrom) return null;
              let YY = qY + vY.length;
              if (YY <= this.safeTo) {
                let QY = vY.prop(lY.l.lookAhead);
                if (!QY || YY + QY < this.fragment.to) return vY
              }
            }
            this.index[QY]++, qY + vY.length >= Math.max(this.safeFrom, YY) && (this.trees.push(vY), this.start.push(qY), this.index.push(0))
          } else this.index[QY]++, this.nextStart = qY + vY.length
        }
      }
    }
    class LY {
      constructor(YY, QY) {
        this.stream = QY, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = YY.tokenizers.map((YY => new yY))
      }
      getActions(YY) {
        let QY = 0,
          bY = null,
          {
            parser: lY
          } = YY.p,
          {
            tokenizers: HY
          } = lY,
          vY = lY.stateSlot(YY.state, 3),
          qY = YY.curContext ? YY.curContext.hash : 0,
          BY = 0;
        for (let VY = 0; VY < HY.length; VY++) {
          if (0 == (1 << VY & vY)) continue;
          let lY = HY[VY],
            yY = this.tokens[VY];
          if ((!bY || lY.fallback) && ((lY.contextual || yY.start != YY.pos || yY.mask != vY || yY.context != qY) && (this.updateCachedToken(yY, lY, YY), yY.mask = vY, yY.context = qY), yY.lookAhead > yY.end + 25 && (BY = Math.max(yY.lookAhead, BY)), 0 != yY.value)) {
            let HY = QY;
            if (yY.extended > -1 && (QY = this.addActions(YY, yY.extended, yY.end, QY)), QY = this.addActions(YY, yY.value, yY.end, QY), !lY.extend && (bY = yY, QY > HY)) break
          }
        }
        for (; this.actions.length > QY;) this.actions.pop();
        return BY && YY.setLookAhead(BY), bY || YY.pos != this.stream.end || (bY = new yY, bY.value = YY.p.parser.eofTerm, bY.start = bY.end = YY.pos, QY = this.addActions(YY, bY.value, bY.end, QY)), this.mainToken = bY, this.actions
      }
      getMainToken(YY) {
        if (this.mainToken) return this.mainToken;
        let QY = new yY,
          {
            pos: bY,
            p: lY
          } = YY;
        return QY.start = bY, QY.end = Math.min(bY + 1, lY.stream.end), QY.value = bY == lY.stream.end ? lY.parser.eofTerm : 0, QY
      }
      updateCachedToken(YY, QY, bY) {
        let lY = this.stream.clipPos(bY.pos);
        if (QY.token(this.stream.reset(lY, YY), bY), YY.value > -1) {
          let {
            parser: QY
          } = bY.p;
          for (let lY = 0; lY < QY.specialized.length; lY++)
            if (QY.specialized[lY] == YY.value) {
              let HY = QY.specializers[lY](this.stream.read(YY.start, YY.end), bY);
              if (HY >= 0 && bY.p.parser.dialect.allows(HY >> 1)) {
                0 == (1 & HY) ? YY.value = HY >> 1 : YY.extended = HY >> 1;
                break
              }
            }
        } else YY.value = 0, YY.end = this.stream.clipPos(lY + 1)
      }
      putAction(YY, QY, bY, lY) {
        for (let HY = 0; HY < lY; HY += 3)
          if (this.actions[HY] == YY) return lY;
        return this.actions[lY++] = YY, this.actions[lY++] = QY, this.actions[lY++] = bY, lY
      }
      addActions(YY, QY, bY, lY) {
        let {
          state: HY
        } = YY, {
          parser: vY
        } = YY.p, {
          data: qY
        } = vY;
        for (let BY = 0; BY < 2; BY++)
          for (let YY = vY.stateSlot(HY, BY ? 2 : 1);; YY += 3) {
            if (65535 == qY[YY]) {
              if (1 != qY[YY + 1]) {
                0 == lY && 2 == qY[YY + 1] && (lY = this.putAction(hY(qY, YY + 2), QY, bY, lY));
                break
              }
              YY = hY(qY, YY + 2)
            }
            qY[YY] == QY && (lY = this.putAction(hY(qY, YY + 1), QY, bY, lY))
          }
        return lY
      }
    }
    class mY {
      constructor(YY, QY, bY, lY) {
        this.parser = YY, this.input = QY, this.TZ = lY, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new ZY(QY, lY), this.tokens = new LY(YY, this.stream), this.topTerm = YY.top[1];
        let {
          from: vY
        } = lY[0];
        this.stacks = [HY.start(this, YY.top[0], vY)], this.fragments = bY.length && this.stream.end - vY > 4 * YY.bufferLength ? new AY(bY, YY.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let YY, QY, bY = this.stacks,
          lY = this.minStackPos,
          HY = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == bY.length) {
          let [YY] = bY;
          for (; YY.forceReduce() && YY.stack.length && YY.stack[YY.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let vY = 0; vY < bY.length; vY++) {
          let qY = bY[vY];
          for (;;) {
            if (this.tokens.mainToken = null, qY.pos > lY) HY.push(qY);
            else {
              if (this.advanceStack(qY, HY, bY)) continue;
              {
                YY || (YY = [], QY = []), YY.push(qY);
                let bY = this.tokens.getMainToken(qY);
                QY.push(bY.value, bY.end)
              }
            }
            break
          }
        }
        if (!HY.length) {
          let QY = YY && function(YY) {
            let QY = null;
            for (let bY of YY) {
              let YY = bY.p.stoppedAt;
              (bY.pos == bY.p.stream.end || null != YY && bY.pos > YY) && bY.p.parser.stateFlag(bY.state, 2) && (!QY || QY.score < bY.score) && (QY = bY)
            }
            return QY
          }(YY);
          if (QY) return eY && console.log("Finish with " + this.stackID(QY)), this.stackToTree(QY);
          if (this.parser.strict) throw eY && YY && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + lY);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && YY) {
          let bY = null != this.stoppedAt && YY[0].pos > this.stoppedAt ? YY[0] : this.runRecovery(YY, QY, HY);
          if (bY) return eY && console.log("Force-finish " + this.stackID(bY)), this.stackToTree(bY.forceAll())
        }
        if (this.recovering) {
          let YY = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (HY.length > YY)
            for (HY.sort(((YY, QY) => QY.score - YY.score)); HY.length > YY;) HY.pop();
          HY.some((YY => YY.reducePos > lY)) && this.recovering--
        } else if (HY.length > 1) {
          YY: for (let YY = 0; YY < HY.length - 1; YY++) {
            let QY = HY[YY];
            for (let bY = YY + 1; bY < HY.length; bY++) {
              let lY = HY[bY];
              if (QY.sameState(lY) || QY.buffer.length > 500 && lY.buffer.length > 500) {
                if (!((QY.score - lY.score || QY.buffer.length - lY.buffer.length) > 0)) {
                  HY.splice(YY--, 1);
                  continue YY
                }
                HY.splice(bY--, 1)
              }
            }
          }
          HY.length > 12 && (HY.sort(((YY, QY) => QY.score - YY.score)), HY.splice(12, HY.length - 12))
        }
        this.minStackPos = HY[0].pos;
        for (let vY = 1; vY < HY.length; vY++) HY[vY].pos < this.minStackPos && (this.minStackPos = HY[vY].pos);
        return null
      }
      stopAt(YY) {
        if (null != this.stoppedAt && this.stoppedAt < YY) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = YY
      }
      advanceStack(YY, QY, bY) {
        let HY = YY.pos,
          {
            parser: vY
          } = this,
          qY = eY ? this.stackID(YY) + " -> " : "";
        if (null != this.stoppedAt && HY > this.stoppedAt) return YY.forceReduce() ? YY : null;
        if (this.fragments) {
          let QY = YY.curContext && YY.curContext.tracker.strict,
            bY = QY ? YY.curContext.hash : 0;
          for (let BY = this.fragments.nodeAt(HY); BY;) {
            let HY = this.parser.nodeSet.types[BY.type.id] == BY.type ? vY.getGoto(YY.state, BY.type.id) : -1;
            if (HY > -1 && BY.length && (!QY || (BY.prop(lY.l.contextHash) || 0) == bY)) return YY.useNode(BY, HY), eY && console.log(qY + this.stackID(YY) + ` (via reuse of ${vY.getName(BY.type.id)})`), !0;
            if (!(BY instanceof lY.D) || 0 == BY.children.length || BY.positions[0] > 0) break;
            let VY = BY.children[0];
            if (!(VY instanceof lY.D && 0 == BY.positions[0])) break;
            BY = VY
          }
        }
        let BY = vY.stateSlot(YY.state, 4);
        if (BY > 0) return YY.reduce(BY), eY && console.log(qY + this.stackID(YY) + ` (via always-reduce ${vY.getName(65535&BY)})`), !0;
        if (YY.stack.length >= 8400)
          for (; YY.stack.length > 6e3 && YY.forceReduce(););
        let VY = this.tokens.getActions(YY);
        for (let lY = 0; lY < VY.length;) {
          let BY = VY[lY++],
            yY = VY[lY++],
            pY = VY[lY++],
            ZY = lY == VY.length || !bY,
            fY = ZY ? YY : YY.split(),
            CY = this.tokens.mainToken;
          if (fY.apply(BY, yY, CY ? CY.start : fY.pos, pY), eY && console.log(qY + this.stackID(fY) + ` (via ${0==(65536&BY)?"shift":`reduce of ${vY.getName(65535&BY)}`} for ${vY.getName(yY)} @ ${HY}${fY==YY?"":", split"})`), ZY) return !0;
          fY.pos > HY ? QY.push(fY) : bY.push(fY)
        }
        return !1
      }
      advanceFully(YY, QY) {
        let bY = YY.pos;
        for (;;) {
          if (!this.advanceStack(YY, null, null)) return !1;
          if (YY.pos > bY) return PY(YY, QY), !0
        }
      }
      runRecovery(YY, QY, bY) {
        let lY = null,
          HY = !1;
        for (let vY = 0; vY < YY.length; vY++) {
          let qY = YY[vY],
            BY = QY[vY << 1],
            VY = QY[1 + (vY << 1)],
            yY = eY ? this.stackID(qY) + " -> " : "";
          if (qY.deadEnd) {
            if (HY) continue;
            if (HY = !0, qY.restart(), eY && console.log(yY + this.stackID(qY) + " (restarted)"), this.advanceFully(qY, bY)) continue
          }
          let pY = qY.split(),
            ZY = yY;
          for (let YY = 0; YY < 10 && pY.forceReduce(); YY++) {
            if (eY && console.log(ZY + this.stackID(pY) + " (via force-reduce)"), this.advanceFully(pY, bY)) break;
            eY && (ZY = this.stackID(pY) + " -> ")
          }
          for (let YY of qY.recoverByInsert(BY)) eY && console.log(yY + this.stackID(YY) + " (via recover-insert)"), this.advanceFully(YY, bY);
          this.stream.end > qY.pos ? (VY == qY.pos && (VY++, BY = 0), qY.recoverByDelete(BY, VY), eY && console.log(yY + this.stackID(qY) + ` (via recover-delete ${this.parser.getName(BY)})`), PY(qY, bY)) : (!lY || lY.score < pY.score) && (lY = pY)
        }
        return lY
      }
      stackToTree(YY) {
        return YY.close(), lY.D.build({
          buffer: BY.create(YY),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.TZ[0].from,
          length: YY.pos - this.TZ[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(YY) {
        let QY = (DY || (DY = new WeakMap)).get(YY);
        return QY || DY.set(YY, QY = String.fromCodePoint(this.nextStackID++)), QY + YY
      }
    }

    function PY(YY, QY) {
      for (let bY = 0; bY < QY.length; bY++) {
        let lY = QY[bY];
        if (lY.pos == YY.pos && lY.sameState(YY)) return void(QY[bY].score < YY.score && (QY[bY] = YY))
      }
      QY.push(YY)
    }
    class rY {
      constructor(YY, QY, bY) {
        this.source = YY, this.flags = QY, this.disabled = bY
      }
      allows(YY) {
        return !this.disabled || 0 == this.disabled[YY]
      }
    }
    const jY = YY => YY;
    class cY extends lY.w {
      constructor(YY) {
        if (super(), this.wrappers = [], 14 != YY.version) throw new RangeError(`Parser version (${YY.version}) doesn't match runtime version (14)`);
        let QY = YY.nodeNames.split(" ");
        this.minRepeatTerm = QY.length;
        for (let lY = 0; lY < YY.repeatNodeCount; lY++) QY.push("");
        let bY = Object.keys(YY.topRules).map((QY => YY.topRules[QY][1])),
          HY = [];
        for (let lY = 0; lY < QY.length; lY++) HY.push([]);

        function vY(YY, QY, bY) {
          HY[YY].push([QY, QY.deserialize(String(bY))])
        }
        if (YY.nodeProps)
          for (let BY of YY.nodeProps) {
            let YY = BY[0];
            "string" == typeof YY && (YY = lY.l[YY]);
            for (let QY = 1; QY < BY.length;) {
              let bY = BY[QY++];
              if (bY >= 0) vY(bY, YY, BY[QY++]);
              else {
                let lY = BY[QY + -bY];
                for (let HY = -bY; HY > 0; HY--) vY(BY[QY++], YY, lY);
                QY++
              }
            }
          }
        this.nodeSet = new lY.m(QY.map(((QY, vY) => lY.o.define({
          name: vY >= this.minRepeatTerm ? void 0 : QY,
          id: vY,
          props: HY[vY],
          top: bY.indexOf(vY) > -1,
          error: 0 == vY,
          skipped: YY.skippedNodes && YY.skippedNodes.indexOf(vY) > -1
        })))), YY.propSources && (this.nodeSet = this.nodeSet.extend(...YY.propSources)), this.strict = !1, this.bufferLength = lY.d;
        let qY = VY(YY.tokenData);
        this.context = YY.context, this.specializerSpecs = YY.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let lY = 0; lY < this.specializerSpecs.length; lY++) this.specialized[lY] = this.specializerSpecs[lY].term;
        this.specializers = this.specializerSpecs.map(wY), this.states = VY(YY.states, Uint32Array), this.data = VY(YY.stateData), this.goto = VY(YY.goto), this.maxTerm = YY.maxTerm, this.tokenizers = YY.tokenizers.map((YY => "number" == typeof YY ? new fY(qY, YY) : YY)), this.topRules = YY.topRules, this.dialects = YY.dialects || {}, this.dynamicPrecedences = YY.dynamicPrecedences || null, this.tokenPrecTable = YY.tokenPrec, this.termNames = YY.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(YY, QY, bY) {
        let lY = new mY(this, YY, QY, bY);
        for (let HY of this.wrappers) lY = HY(lY, YY, QY, bY);
        return lY
      }
      getGoto(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          lY = this.goto;
        if (QY >= lY[0]) return -1;
        for (let HY = lY[QY + 1];;) {
          let QY = lY[HY++],
            vY = 1 & QY,
            qY = lY[HY++];
          if (vY && bY) return qY;
          for (let bY = HY + (QY >> 1); HY < bY; HY++)
            if (lY[HY] == YY) return qY;
          if (vY) return -1
        }
      }
      hasAction(YY, QY) {
        let bY = this.data;
        for (let lY = 0; lY < 2; lY++)
          for (let HY, vY = this.stateSlot(YY, lY ? 2 : 1);; vY += 3) {
            if (65535 == (HY = bY[vY])) {
              if (1 != bY[vY + 1]) {
                if (2 == bY[vY + 1]) return hY(bY, vY + 2);
                break
              }
              HY = bY[vY = hY(bY, vY + 2)]
            }
            if (HY == QY || 0 == HY) return hY(bY, vY + 1)
          }
        return 0
      }
      stateSlot(YY, QY) {
        return this.states[6 * YY + QY]
      }
      stateFlag(YY, QY) {
        return (this.stateSlot(YY, 0) & QY) > 0
      }
      validAction(YY, QY) {
        return !!this.allActions(YY, (YY => YY == QY || null))
      }
      allActions(YY, QY) {
        let bY = this.stateSlot(YY, 4),
          lY = bY ? QY(bY) : void 0;
        for (let HY = this.stateSlot(YY, 1); null == lY; HY += 3) {
          if (65535 == this.data[HY]) {
            if (1 != this.data[HY + 1]) break;
            HY = hY(this.data, HY + 2)
          }
          lY = QY(hY(this.data, HY + 1))
        }
        return lY
      }
      nextStates(YY) {
        let QY = [];
        for (let bY = this.stateSlot(YY, 1);; bY += 3) {
          if (65535 == this.data[bY]) {
            if (1 != this.data[bY + 1]) break;
            bY = hY(this.data, bY + 2)
          }
          if (0 == (1 & this.data[bY + 2])) {
            let YY = this.data[bY + 1];
            QY.some(((QY, bY) => 1 & bY && QY == YY)) || QY.push(this.data[bY], YY)
          }
        }
        return QY
      }
      configure(YY) {
        let QY = Object.assign(Object.create(cY.prototype), this);
        if (YY.props && (QY.nodeSet = this.nodeSet.extend(...YY.props)), YY.top) {
          let bY = this.topRules[YY.top];
          if (!bY) throw new RangeError(`Invalid top rule name ${YY.top}`);
          QY.top = bY
        }
        return YY.tokenizers && (QY.tokenizers = this.tokenizers.map((QY => {
          let bY = YY.tokenizers.find((YY => YY.from == QY));
          return bY ? bY.to : QY
        }))), YY.specializers && (QY.specializers = this.specializers.slice(), QY.specializerSpecs = this.specializerSpecs.map(((bY, lY) => {
          let HY = YY.specializers.find((YY => YY.from == bY.external));
          if (!HY) return bY;
          let vY = Object.assign(Object.assign({}, bY), {
            external: HY.to
          });
          return QY.specializers[lY] = wY(vY), vY
        }))), YY.contextTracker && (QY.context = YY.contextTracker), YY.dialect && (QY.dialect = this.parseDialect(YY.dialect)), null != YY.strict && (QY.strict = YY.strict), YY.wrap && (QY.wrappers = QY.wrappers.concat(YY.wrap)), null != YY.bufferLength && (QY.bufferLength = YY.bufferLength), QY
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(YY) {
        return this.termNames ? this.termNames[YY] : String(YY <= this.maxNode && this.nodeSet.types[YY].name || YY)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(YY) {
        let QY = this.dynamicPrecedences;
        return null == QY ? 0 : QY[YY] || 0
      }
      parseDialect(YY) {
        let QY = Object.keys(this.dialects),
          bY = QY.map((() => !1));
        if (YY)
          for (let HY of YY.split(" ")) {
            let YY = QY.indexOf(HY);
            YY >= 0 && (bY[YY] = !0)
          }
        let lY = null;
        for (let HY = 0; HY < QY.length; HY++)
          if (!bY[HY])
            for (let YY, bY = this.dialects[QY[HY]]; 65535 != (YY = this.data[bY++]);)(lY || (lY = new Uint8Array(this.maxTerm + 1)))[YY] = 1;
        return new rY(YY, bY, lY)
      }
      static deserialize(YY) {
        return new cY(YY)
      }
    }

    function hY(YY, QY) {
      return YY[QY] | YY[QY + 1] << 16
    }

    function wY(YY) {
      if (YY.external) {
        let QY = YY.extend ? 1 : 0;
        return (bY, lY) => YY.external(bY, lY) << 1 | QY
      }
      return YY.get
    }
    var dY = bY(54832);
    const gY = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      zY = new class {
        constructor(YY) {
          this.start = YY.start, this.shift = YY.shift || jY, this.reduce = YY.reduce || jY, this.reuse = YY.reuse || jY, this.hash = YY.hash || (() => 0), this.strict = !1 !== YY.strict
        }
      }({
        start: !1,
        shift: (YY, QY) => 5 == QY || 6 == QY || 320 == QY ? YY : 321 == QY,
        strict: !1
      }),
      iY = new oY(((YY, QY) => {
        let {
          next: bY
        } = YY;
        (125 == bY || -1 == bY || QY.context) && YY.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      uY = new oY(((YY, QY) => {
        let bY, {
          next: lY
        } = YY;
        gY.indexOf(lY) > -1 || (47 != lY || 47 != (bY = YY.peek(1)) && 42 != bY) && (125 == lY || 59 == lY || -1 == lY || QY.context || YY.acceptToken(316))
      }), {
        contextual: !0
      }),
      OY = new oY(((YY, QY) => {
        91 != YY.next || QY.context || YY.acceptToken(317)
      }), {
        contextual: !0
      }),
      WY = new oY(((YY, QY) => {
        let {
          next: bY
        } = YY;
        if (43 == bY || 45 == bY) {
          if (YY.advance(), bY == YY.next) {
            YY.advance();
            let bY = !QY.context && QY.canShift(1);
            YY.acceptToken(bY ? 1 : 2)
          }
        } else 63 == bY && 46 == YY.peek(1) && (YY.advance(), YY.advance(), (YY.next < 48 || YY.next > 57) && YY.acceptToken(3))
      }), {
        contextual: !0
      });

    function tY(YY, QY) {
      return YY >= 65 && YY <= 90 || YY >= 97 && YY <= 122 || 95 == YY || YY >= 192 || !QY && YY >= 48 && YY <= 57
    }
    const EY = new oY(((YY, QY) => {
        if (60 != YY.next || !QY.dialectEnabled(0)) return;
        if (YY.advance(), 47 == YY.next) return;
        let bY = 0;
        for (; gY.indexOf(YY.next) > -1;) YY.advance(), bY++;
        if (tY(YY.next, !0)) {
          for (YY.advance(), bY++; tY(YY.next, !1);) YY.advance(), bY++;
          for (; gY.indexOf(YY.next) > -1;) YY.advance(), bY++;
          if (44 == YY.next) return;
          for (let QY = 0;; QY++) {
            if (7 == QY) {
              if (!tY(YY.next, !0)) return;
              break
            }
            if (YY.next != "extends".charCodeAt(QY)) break;
            YY.advance(), bY++
          }
        }
        YY.acceptToken(4, -bY)
      })),
      UY = (0, dY.d)({
        "get set async static": dY.g.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": dY.g.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": dY.g.operatorKeyword,
        "let var const using function class extends": dY.g.definitionKeyword,
        "import export from": dY.g.moduleKeyword,
        "with debugger new": dY.g.keyword,
        TemplateString: dY.g.special(dY.g.string),
        super: dY.g.atom,
        BooleanLiteral: dY.g.bool,
        this: dY.g.self,
        null: dY.g.null,
        Star: dY.g.modifier,
        VariableName: dY.g.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": dY.g.function(dY.g.variableName),
        VariableDefinition: dY.g.definition(dY.g.variableName),
        Label: dY.g.labelName,
        PropertyName: dY.g.propertyName,
        PrivatePropertyName: dY.g.special(dY.g.propertyName),
        "CallExpression/MemberExpression/PropertyName": dY.g.function(dY.g.propertyName),
        "FunctionDeclaration/VariableDefinition": dY.g.function(dY.g.definition(dY.g.variableName)),
        "ClassDeclaration/VariableDefinition": dY.g.definition(dY.g.className),
        "NewExpression/VariableName": dY.g.className,
        PropertyDefinition: dY.g.definition(dY.g.propertyName),
        PrivatePropertyDefinition: dY.g.definition(dY.g.special(dY.g.propertyName)),
        UpdateOp: dY.g.updateOperator,
        "LineComment Hashbang": dY.g.lineComment,
        BlockComment: dY.g.blockComment,
        Number: dY.g.number,
        String: dY.g.string,
        Escape: dY.g.escape,
        ArithOp: dY.g.arithmeticOperator,
        LogicOp: dY.g.logicOperator,
        BitOp: dY.g.bitwiseOperator,
        CompareOp: dY.g.compareOperator,
        RegExp: dY.g.regexp,
        Equals: dY.g.definitionOperator,
        Arrow: dY.g.function(dY.g.punctuation),
        ": Spread": dY.g.punctuation,
        "( )": dY.g.paren,
        "[ ]": dY.g.squareBracket,
        "{ }": dY.g.brace,
        "InterpolationStart InterpolationEnd": dY.g.special(dY.g.brace),
        ".": dY.g.derefOperator,
        ", ;": dY.g.separator,
        "@": dY.g.meta,
        TypeName: dY.g.typeName,
        TypeDefinition: dY.g.definition(dY.g.typeName),
        "type enum interface implements namespace module declare": dY.g.definitionKeyword,
        "abstract global Privacy readonly override": dY.g.modifier,
        "is keyof unique infer asserts": dY.g.operatorKeyword,
        JSXAttributeValue: dY.g.attributeValue,
        JSXText: dY.g.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": dY.g.angleBracket,
        "JSXIdentifier JSXNameSpacedName": dY.g.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": dY.g.attributeName,
        "JSXBuiltin/JSXIdentifier": dY.g.standard(dY.g.tagName)
      }),
      NY = {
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
      IY = {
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
      sY = {
        __proto__: null,
        "<": 193
      },
      nY = cY.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: zY,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [UY],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [uY, OY, WY, EY, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, iY, new CY("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new CY("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: YY => NY[YY] || -1
        }, {
          term: 343,
          get: YY => IY[YY] || -1
        }, {
          term: 95,
          get: YY => sY[YY] || -1
        }],
        tokenPrec: 15201
      });
    var MY = bY(54822),
      aY = bY(54799),
      XY = bY(54805),
      TY = bY(54795);
    const RY = [(0, TY.r)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, TY.r)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, TY.r)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, TY.r)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, TY.r)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, TY.r)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, TY.r)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, TY.r)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, TY.r)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, TY.r)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, TY.r)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      SY = RY.concat([(0, TY.r)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, TY.r)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, TY.r)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      JY = new lY.s,
      kY = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function YQ(YY) {
      return (QY, bY) => {
        let lY = QY.node.getChild("VariableDefinition");
        return lY && bY(lY, YY), !0
      }
    }
    const QQ = ["FunctionDeclaration"],
      bQ = {
        FunctionDeclaration: YQ("function"),
        ClassDeclaration: YQ("class"),
        ClassExpression: () => !0,
        EnumDeclaration: YQ("constant"),
        TypeAliasDeclaration: YQ("type"),
        NamespaceDeclaration: YQ("namespace"),
        VariableDefinition(YY, QY) {
          YY.matchContext(QQ) || QY(YY, "variable")
        },
        TypeDefinition(YY, QY) {
          QY(YY, "type")
        },
        __proto__: null
      };

    function lQ(YY, QY) {
      let bY = JY.get(QY);
      if (bY) return bY;
      let HY = [],
        vY = !0;

      function qY(QY, bY) {
        let lY = YY.sliceString(QY.from, QY.to);
        HY.push({
          label: lY,
          type: bY
        })
      }
      return QY.cursor(lY.h.IncludeAnonymous).iterate((QY => {
        if (vY) vY = !1;
        else if (QY.name) {
          let YY = bQ[QY.name];
          if (YY && YY(QY, qY) || kY.has(QY.name)) return !1
        } else if (QY.to - QY.from > 8192) {
          for (let bY of lQ(YY, QY.node)) HY.push(bY);
          return !1
        }
      })), JY.set(QY, HY), HY
    }
    const HQ = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      vQ = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function qQ(YY) {
      let QY = (0, MY.fb)(YY.state).resolveInner(YY.pos, -1);
      if (vQ.indexOf(QY.name) > -1) return null;
      let bY = "VariableName" == QY.name || QY.to - QY.from < 20 && HQ.test(YY.state.sliceDoc(QY.from, QY.to));
      if (!bY && !YY.explicit) return null;
      let lY = [];
      for (let HY = QY; HY; HY = HY.parent) kY.has(HY.name) && (lY = lY.concat(lQ(YY.state.doc, HY)));
      return {
        options: lY,
        from: bY ? QY.from : YY.pos,
        validFor: HQ
      }
    }
    const BQ = MY.e.define({
        name: "javascript",
        parser: nY.configure({
          props: [MY.M.add({
            IfStatement: (0, MY.k)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, MY.k)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: MY.s,
            SwitchBody: YY => {
              let QY = YY.textAfter,
                bY = /^\s*\}/.test(QY),
                lY = /^\s*(case|default)\b/.test(QY);
              return YY.baseIndent + (bY ? 0 : lY ? 1 : 2) * YY.unit
            },
            Block: (0, MY.p)({
              closing: "}"
            }),
            ArrowFunction: YY => YY.baseIndent + YY.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, MY.k)({
              except: /^\s*{/
            }),
            JSXElement(YY) {
              let QY = /^\s*<\//.test(YY.textAfter);
              return YY.lineIndent(YY.node.from) + (QY ? 0 : YY.unit)
            },
            JSXEscape(YY) {
              let QY = /\s*\}/.test(YY.textAfter);
              return YY.lineIndent(YY.node.from) + (QY ? 0 : YY.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": YY => YY.column(YY.node.from) + YY.unit
          }), MY.C.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": MY.x,
            BlockComment: YY => ({
              from: YY.from + 2,
              to: YY.to - 2
            }),
            JSXElement(YY) {
              let QY = YY.firstChild;
              if (!QY || "JSXSelfClosingTag" == QY.name) return null;
              let bY = YY.lastChild;
              return {
                from: QY.to,
                to: bY.type.isError ? YY.to : bY.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(YY) {
              var QY;
              let bY = null === (QY = YY.firstChild) || void 0 === QY ? void 0 : QY.nextSibling,
                lY = YY.lastChild;
              return !bY || bY.type.isError ? null : {
                from: bY.to,
                to: lY.type.isError ? YY.to : lY.from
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
      VQ = {
        test: YY => /^JSX/.test(YY.name),
        facet: (0, MY.m)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      yQ = BQ.configure({
        dialect: "ts"
      }, "typescript"),
      pQ = BQ.configure({
        dialect: "jsx",
        props: [MY.$.add((YY => YY.isTop ? [VQ] : void 0))]
      }),
      ZQ = BQ.configure({
        dialect: "jsx ts",
        props: [MY.$.add((YY => YY.isTop ? [VQ] : void 0))]
      }, "typescript");
    let fQ = YY => ({
      label: YY,
      type: "keyword"
    });
    const CQ = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(fQ),
      oQ = CQ.concat(["declare", "implements", "private", "protected", "public"].map(fQ));

    function FQ() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        QY = YY.jsx ? YY.typescript ? ZQ : pQ : YY.typescript ? yQ : BQ,
        bY = YY.typescript ? SY.concat(oQ) : RY.concat(CQ);
      return new MY.g(QY, [BQ.data.of({
        autocomplete: (0, TY.q)(vQ, (0, TY.j)(bY))
      }), BQ.data.of({
        autocomplete: qQ
      }), YY.jsx ? eQ : []])
    }

    function xQ(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YY.length;
      for (let lY = null === QY || void 0 === QY ? void 0 : QY.firstChild; lY; lY = lY.nextSibling)
        if ("JSXIdentifier" == lY.name || "JSXBuiltin" == lY.name || "JSXNamespacedName" == lY.name || "JSXMemberExpression" == lY.name) return YY.sliceString(lY.from, Math.min(lY.to, bY));
      return ""
    }
    const KQ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      eQ = XY.i.inputHandler.of(((YY, QY, bY, lY, HY) => {
        if ((KQ ? YY.composing : YY.compositionStarted) || YY.state.readOnly || QY != bY || ">" != lY && "/" != lY || !BQ.isActiveAt(YY.state, QY, -1)) return !1;
        let vY = HY(),
          {
            state: qY
          } = vY,
          BY = qY.changeByRange((YY => {
            var QY;
            let bY, {
                head: HY
              } = YY,
              vY = (0, MY.fb)(qY).resolveInner(HY - 1, -1);
            if ("JSXStartTag" == vY.name && (vY = vY.parent), qY.doc.sliceString(HY - 1, HY) != lY || "JSXAttributeValue" == vY.name && vY.to > HY);
            else {
              if (">" == lY && "JSXFragmentTag" == vY.name) return {
                range: YY,
                changes: {
                  from: HY,
                  insert: "</>"
                }
              };
              if ("/" == lY && "JSXStartCloseTag" == vY.name) {
                let YY = vY.parent,
                  lY = YY.parent;
                if (lY && YY.from == HY - 2 && ((bY = xQ(qY.doc, lY.firstChild, HY)) || "JSXFragmentTag" == (null === (QY = lY.firstChild) || void 0 === QY ? void 0 : QY.name))) {
                  let YY = `${bY}>`;
                  return {
                    range: aY.k.cursor(HY + YY.length, -1),
                    changes: {
                      from: HY,
                      insert: YY
                    }
                  }
                }
              } else if (">" == lY) {
                let QY = function(YY) {
                  for (;;) {
                    if ("JSXOpenTag" == YY.name || "JSXSelfClosingTag" == YY.name || "JSXFragmentTag" == YY.name) return YY;
                    if ("JSXEscape" == YY.name || !YY.parent) return null;
                    YY = YY.parent
                  }
                }(vY);
                if (QY && "JSXOpenTag" == QY.name && !/^\/?>|^<\//.test(qY.doc.sliceString(HY, HY + 2)) && (bY = xQ(qY.doc, QY, HY))) return {
                  range: YY,
                  changes: {
                    from: HY,
                    insert: `</${bY}>`
                  }
                }
              }
            }
            return {
              range: YY
            }
          }));
        return !BY.changes.empty && (YY.dispatch([vY, qY.update(BY, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54822: (YY, QY, bY) => {
    bY.d(QY, {
      $: () => ZY,
      A: () => yQ,
      C: () => TY,
      E: () => KY,
      H: () => dY,
      K: () => zY,
      M: () => uY,
      P: () => aY,
      R: () => gY,
      V: () => wY,
      Z: () => IQ,
      b: () => GQ,
      c: () => iY,
      cb: () => PQ,
      db: () => xY,
      e: () => oY,
      fb: () => FY,
      g: () => cY,
      j: () => tQ,
      k: () => nY,
      l: () => cQ,
      m: () => pY,
      p: () => NY,
      s: () => sY,
      t: () => eQ,
      x: () => RY
    });
    var lY, HY = bY(54830),
      vY = bY(54799),
      qY = bY(54805),
      BY = bY(54832),
      VY = bY(54812);
    const yY = new HY.l;

    function pY(YY) {
      return vY.r.define({
        combine: YY ? QY => QY.concat(YY) : void 0
      })
    }
    const ZY = new HY.l;
    class fY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = YY, this.name = lY, vY.o.prototype.hasOwnProperty("tree") || Object.defineProperty(vY.o.prototype, "tree", {
          get() {
            return FY(this)
          }
        }), this.parser = QY, this.extension = [jY.of(this), vY.o.languageData.of(((YY, QY, bY) => {
          let lY = CY(YY, QY, bY),
            HY = lY.type.prop(yY);
          if (!HY) return [];
          let vY = YY.facet(HY),
            qY = lY.type.prop(ZY);
          if (qY) {
            let HY = lY.resolve(QY - lY.from, bY);
            for (let QY of qY)
              if (QY.test(HY, YY)) {
                let bY = YY.facet(QY.facet);
                return "replace" == QY.type ? bY : bY.concat(vY)
              }
          }
          return vY
        }))].concat(bY)
      }
      isActiveAt(YY, QY) {
        return CY(YY, QY, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(yY) == this.data
      }
      findRegions(YY) {
        let QY = YY.facet(jY);
        if ((null === QY || void 0 === QY ? void 0 : QY.data) == this.data) return [{
          from: 0,
          to: YY.doc.length
        }];
        if (!QY || !QY.allowsNesting) return [];
        let bY = [],
          lY = (YY, QY) => {
            if (YY.prop(yY) == this.data) return void bY.push({
              from: QY,
              to: QY + YY.length
            });
            let vY = YY.prop(HY.l.mounted);
            if (vY) {
              if (vY.tree.prop(yY) == this.data) {
                if (vY.overlay)
                  for (let YY of vY.overlay) bY.push({
                    from: YY.from + QY,
                    to: YY.to + QY
                  });
                else bY.push({
                  from: QY,
                  to: QY + YY.length
                });
                return
              }
              if (vY.overlay) {
                let YY = bY.length;
                if (lY(vY.tree, vY.overlay[0].from + QY), bY.length > YY) return
              }
            }
            for (let bY = 0; bY < YY.children.length; bY++) {
              let vY = YY.children[bY];
              vY instanceof HY.D && lY(vY, YY.positions[bY] + QY)
            }
          };
        return lY(FY(YY), 0), bY
      }
      get allowsNesting() {
        return !0
      }
    }

    function CY(YY, QY, bY) {
      let lY = YY.facet(jY),
        vY = FY(YY).topNode;
      if (!lY || lY.allowsNesting)
        for (let qY = vY; qY; qY = qY.enter(QY, bY, HY.h.ExcludeBuffers | HY.h.EnterBracketed)) qY.type.isTop && (vY = qY);
      return vY
    }
    fY.setState = vY.F.define();
    class oY extends fY {
      constructor(YY, QY, bY) {
        super(YY, QY, [], bY), this.parser = QY
      }
      static define(YY) {
        let QY = pY(YY.languageData);
        return new oY(QY, YY.parser.configure({
          props: [yY.add((YY => YY.isTop ? QY : void 0))]
        }), YY.name)
      }
      configure(YY, QY) {
        return new oY(this.data, this.parser.configure(YY), QY || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function FY(YY) {
      let QY = YY.field(fY.state, !1);
      return QY ? QY.tree : HY.D.empty
    }

    function xY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY.doc.length;
      var bY;
      return (null === (bY = YY.field(fY.state, !1)) || void 0 === bY ? void 0 : bY.context.isDone(QY)) || !1
    }

    function KY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY.viewport.to,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        lY = function(YY, QY) {
          let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var lY;
          let HY = null === (lY = YY.field(fY.state, !1)) || void 0 === lY ? void 0 : lY.context;
          if (!HY) return null;
          let vY = HY.viewport;
          HY.updateViewport({
            from: 0,
            to: QY
          });
          let qY = HY.isDone(QY) || HY.work(bY, QY) ? HY.tree : null;
          return HY.updateViewport(vY), qY
        }(YY.state, QY, bY);
      return lY != FY(YY.state) && YY.dispatch({}), !!lY
    }
    class eY {
      constructor(YY) {
        this.doc = YY, this.cursorPos = 0, this.string = "", this.cursor = YY.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(YY) {
        return this.string = this.cursor.next(YY - this.cursorPos).value, this.cursorPos = YY + this.string.length, this.cursorPos - this.string.length
      }
      chunk(YY) {
        return this.syncTo(YY), this.string
      }
      get lineChunks() {
        return !0
      }
      read(YY, QY) {
        let bY = this.cursorPos - this.string.length;
        return YY < bY || QY >= this.cursorPos ? this.doc.sliceString(YY, QY) : this.string.slice(YY - bY, QY - bY)
      }
    }
    let DY = null;
    class GY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          lY = arguments.length > 3 ? arguments[3] : void 0,
          HY = arguments.length > 4 ? arguments[4] : void 0,
          vY = arguments.length > 5 ? arguments[5] : void 0,
          qY = arguments.length > 6 ? arguments[6] : void 0,
          BY = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = YY, this.state = QY, this.fragments = bY, this.tree = lY, this.treeLen = HY, this.viewport = vY, this.skipped = qY, this.scheduleOn = BY, this.parse = null, this.tempSkipped = []
      }
      static create(YY, QY, bY) {
        return new GY(YY, QY, [], HY.D.empty, 0, bY, [], null)
      }
      startParse() {
        return this.parser.startParse(new eY(this.state.doc), this.fragments)
      }
      work(YY, QY) {
        return null != QY && QY >= this.state.doc.length && (QY = void 0), this.tree != HY.D.empty && this.isDone(null !== QY && void 0 !== QY ? QY : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var bY;
          if ("number" == typeof YY) {
            let QY = Date.now() + YY;
            YY = () => Date.now() > QY
          }
          for (this.parse || (this.parse = this.startParse()), null != QY && (null == this.parse.stoppedAt || this.parse.stoppedAt > QY) && QY < this.state.doc.length && this.parse.stopAt(QY);;) {
            let lY = this.parse.advance();
            if (lY) {
              if (this.fragments = this.withoutTempSkipped(HY.A.addTree(lY, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (bY = this.parse.stoppedAt) && void 0 !== bY ? bY : this.state.doc.length, this.tree = lY, this.parse = null, !(this.treeLen < (null !== QY && void 0 !== QY ? QY : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (YY()) return !1
          }
        }))
      }
      takeTree() {
        let YY, QY;
        this.parse && (YY = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > YY) && this.parse.stopAt(YY), this.withContext((() => {
          for (; !(QY = this.parse.advance()););
        })), this.treeLen = YY, this.tree = QY, this.fragments = this.withoutTempSkipped(HY.A.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(YY) {
        let QY = DY;
        DY = this;
        try {
          return YY()
        } finally {
          DY = QY
        }
      }
      withoutTempSkipped(YY) {
        for (let QY; QY = this.tempSkipped.pop();) YY = AY(YY, QY.from, QY.to);
        return YY
      }
      changes(YY, QY) {
        let {
          fragments: bY,
          tree: lY,
          treeLen: vY,
          viewport: qY,
          skipped: BY
        } = this;
        if (this.takeTree(), !YY.empty) {
          let QY = [];
          if (YY.iterChangedRanges(((YY, bY, lY, HY) => QY.push({
              fromA: YY,
              toA: bY,
              fromB: lY,
              toB: HY
            }))), bY = HY.A.applyChanges(bY, QY), lY = HY.D.empty, vY = 0, qY = {
              from: YY.mapPos(qY.from, -1),
              to: YY.mapPos(qY.to, 1)
            }, this.skipped.length) {
            BY = [];
            for (let QY of this.skipped) {
              let bY = YY.mapPos(QY.from, 1),
                lY = YY.mapPos(QY.to, -1);
              bY < lY && BY.push({
                from: bY,
                to: lY
              })
            }
          }
        }
        return new GY(this.parser, QY, bY, lY, vY, qY, BY, this.scheduleOn)
      }
      updateViewport(YY) {
        if (this.viewport.from == YY.from && this.viewport.to == YY.to) return !1;
        this.viewport = YY;
        let QY = this.skipped.length;
        for (let bY = 0; bY < this.skipped.length; bY++) {
          let {
            from: QY,
            to: lY
          } = this.skipped[bY];
          QY < YY.to && lY > YY.from && (this.fragments = AY(this.fragments, QY, lY), this.skipped.splice(bY--, 1))
        }
        return !(this.skipped.length >= QY) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(YY, QY) {
        this.skipped.push({
          from: YY,
          to: QY
        })
      }
      static getSkippingParser(YY) {
        return new class extends HY.w {
          createParse(QY, bY, lY) {
            let vY = lY[0].from,
              qY = lY[lY.length - 1].to;
            return {
              parsedPos: vY,
              advance() {
                let QY = DY;
                if (QY) {
                  for (let YY of lY) QY.tempSkipped.push(YY);
                  YY && (QY.scheduleOn = QY.scheduleOn ? Promise.all([QY.scheduleOn, YY]) : YY)
                }
                return this.parsedPos = qY, new HY.D(HY.o.none, [], [], qY - vY)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(YY) {
        YY = Math.min(YY, this.state.doc.length);
        let QY = this.fragments;
        return this.treeLen >= YY && QY.length && 0 == QY[0].from && QY[0].to >= YY
      }
      static get() {
        return DY
      }
    }

    function AY(YY, QY, bY) {
      return HY.A.applyChanges(YY, [{
        fromA: QY,
        toA: bY,
        fromB: QY,
        toB: bY
      }])
    }
    class LY {
      constructor(YY) {
        this.context = YY, this.tree = YY.tree
      }
      apply(YY) {
        if (!YY.docChanged && this.tree == this.context.tree) return this;
        let QY = this.context.changes(YY.changes, YY.state),
          bY = this.context.treeLen == YY.startState.doc.length ? void 0 : Math.max(YY.changes.mapPos(this.context.treeLen), QY.viewport.to);
        return QY.work(20, bY) || QY.takeTree(), new LY(QY)
      }
      static init(YY) {
        let QY = Math.min(3e3, YY.doc.length),
          bY = GY.create(YY.facet(jY).parser, YY, {
            from: 0,
            to: QY
          });
        return bY.work(20, QY) || bY.takeTree(), new LY(bY)
      }
    }
    fY.state = vY.G.define({
      create: LY.init,
      update(YY, QY) {
        for (let bY of QY.effects)
          if (bY.is(fY.setState)) return bY.value;
        return QY.startState.facet(jY) != QY.state.facet(jY) ? LY.init(QY.state) : YY.apply(QY)
      }
    });
    let mY = YY => {
      let QY = setTimeout((() => YY()), 500);
      return () => clearTimeout(QY)
    };
    "undefined" != typeof requestIdleCallback && (mY = YY => {
      let QY = -1,
        bY = setTimeout((() => {
          QY = requestIdleCallback(YY, {
            timeout: 400
          })
        }), 100);
      return () => QY < 0 ? clearTimeout(bY) : cancelIdleCallback(QY)
    });
    const PY = "undefined" != typeof navigator && (null === (lY = navigator.scheduling) || void 0 === lY ? void 0 : lY.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      rY = qY.p.fromClass(class {
        constructor(YY) {
          this.view = YY, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(YY) {
          let QY = this.view.state.field(fY.state).context;
          (QY.updateViewport(YY.view.viewport) || this.view.viewport.to > QY.treeLen) && this.scheduleWork(), (YY.docChanged || YY.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(QY)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: YY
          } = this.view, QY = YY.field(fY.state);
          QY.tree == QY.context.tree && QY.context.isDone(YY.doc.length) || (this.working = mY(this.work))
        }
        work(YY) {
          this.working = null;
          let QY = Date.now();
          if (this.chunkEnd < QY && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = QY + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: bY,
            viewport: {
              to: lY
            }
          } = this.view, HY = bY.field(fY.state);
          if (HY.tree == HY.context.tree && HY.context.isDone(lY + 1e5)) return;
          let vY = Date.now() + Math.min(this.chunkBudget, 100, YY && !PY ? Math.max(25, YY.timeRemaining() - 5) : 1e9),
            qY = HY.context.treeLen < lY && bY.doc.length > lY + 1e3,
            BY = HY.context.work((() => PY && PY() || Date.now() > vY), lY + (qY ? 0 : 1e5));
          this.chunkBudget -= Date.now() - QY, (BY || this.chunkBudget <= 0) && (HY.context.takeTree(), this.view.dispatch({
            effects: fY.setState.of(new LY(HY.context))
          })), this.chunkBudget > 0 && (!BY || qY) && this.scheduleWork(), this.checkAsyncSchedule(HY.context)
        }
        checkAsyncSchedule(YY) {
          YY.scheduleOn && (this.workScheduled++, YY.scheduleOn.then((() => this.scheduleWork())).catch((YY => (0, qY.X)(this.view.state, YY))).then((() => this.workScheduled--)), YY.scheduleOn = null)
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
      jY = vY.r.define({
        combine: YY => YY.length ? YY[0] : null,
        enables: YY => [fY.state, rY, qY.i.contentAttributes.compute([YY], (QY => {
          let bY = QY.facet(YY);
          return bY && bY.name ? {
            "data-language": bY.name
          } : {}
        }))]
      });
    class cY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = YY, this.support = QY, this.extension = [YY, QY]
      }
    }
    const hY = vY.r.define(),
      wY = vY.r.define({
        combine: YY => {
          if (!YY.length) return "  ";
          let QY = YY[0];
          if (!QY || /\S/.test(QY) || Array.from(QY).some((YY => YY != QY[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(YY[0]));
          return QY
        }
      });

    function dY(YY) {
      let QY = YY.facet(wY);
      return 9 == QY.charCodeAt(0) ? YY.tabSize * QY.length : QY.length
    }

    function gY(YY, QY) {
      let bY = "",
        lY = YY.tabSize,
        HY = YY.facet(wY)[0];
      if ("\t" == HY) {
        for (; QY >= lY;) bY += "\t", QY -= lY;
        HY = " "
      }
      for (let vY = 0; vY < QY; vY++) bY += HY;
      return bY
    }

    function zY(YY, QY) {
      YY instanceof vY.o && (YY = new iY(YY));
      for (let lY of YY.state.facet(hY)) {
        let bY = lY(YY, QY);
        if (void 0 !== bY) return bY
      }
      let bY = FY(YY.state);
      return bY.length >= QY ? function(YY, QY, bY) {
        let lY = QY.resolveStack(bY),
          HY = QY.resolveInner(bY, -1).resolve(bY, 0).enterUnfinishedNodesBefore(bY);
        if (HY != lY.node) {
          let YY = [];
          for (let QY = HY; QY && !(QY.from < lY.node.from || QY.to > lY.node.to || QY.from == lY.node.from && QY.type == lY.node.type); QY = QY.parent) YY.push(QY);
          for (let QY = YY.length - 1; QY >= 0; QY--) lY = {
            node: YY[QY],
            next: lY
          }
        }
        return OY(lY, YY, bY)
      }(YY, bY, QY) : null
    }
    class iY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = YY, this.options = QY, this.unit = dY(YY)
      }
      lineAt(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bY = this.state.doc.lineAt(YY),
          {
            simulateBreak: lY,
            simulateDoubleBreak: HY
          } = this.options;
        return null != lY && lY >= bY.from && lY <= bY.to ? HY && lY == YY ? {
          text: "",
          from: YY
        } : (QY < 0 ? lY < YY : lY <= YY) ? {
          text: bY.text.slice(lY - bY.from),
          from: lY
        } : {
          text: bY.text.slice(0, lY - bY.from),
          from: bY.from
        } : bY
      }
      textAfterPos(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && YY == this.options.simulateBreak) return "";
        let {
          text: bY,
          from: lY
        } = this.lineAt(YY, QY);
        return bY.slice(YY - lY, Math.min(bY.length, YY + 100 - lY))
      }
      column(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: bY,
            from: lY
          } = this.lineAt(YY, QY),
          HY = this.countColumn(bY, YY - lY),
          vY = this.options.overrideIndentation ? this.options.overrideIndentation(lY) : -1;
        return vY > -1 && (HY += vY - this.countColumn(bY, bY.search(/\S|$/))), HY
      }
      countColumn(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY.length;
        return (0, vY.W)(YY, this.state.tabSize, QY)
      }
      lineIndent(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: bY,
            from: lY
          } = this.lineAt(YY, QY),
          HY = this.options.overrideIndentation;
        if (HY) {
          let YY = HY(lY);
          if (YY > -1) return YY
        }
        return this.countColumn(bY, bY.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const uY = new HY.l;

    function OY(YY, QY, bY) {
      for (let lY = YY; lY; lY = lY.next) {
        let YY = WY(lY.node);
        if (YY) return YY(EY.create(QY, bY, lY))
      }
      return 0
    }

    function WY(YY) {
      let QY = YY.type.prop(uY);
      if (QY) return QY;
      let bY, lY = YY.firstChild;
      if (lY && (bY = lY.type.prop(HY.l.closedBy))) {
        let QY = YY.lastChild,
          lY = QY && bY.indexOf(QY.name) > -1;
        return YY => IY(YY, !0, 1, void 0, lY && ! function(YY) {
          return YY.pos == YY.options.simulateBreak && YY.options.simulateDoubleBreak
        }(YY) ? QY.from : void 0)
      }
      return null == YY.parent ? tY : null
    }

    function tY() {
      return 0
    }
    class EY extends iY {
      constructor(YY, QY, bY) {
        super(YY.state, YY.options), this.base = YY, this.pos = QY, this.context = bY
      }
      get node() {
        return this.context.node
      }
      static create(YY, QY, bY) {
        return new EY(YY, QY, bY)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(YY) {
        let QY = this.state.doc.lineAt(YY.from);
        for (;;) {
          let bY = YY.resolve(QY.from);
          for (; bY.parent && bY.parent.from == bY.from;) bY = bY.parent;
          if (UY(bY, YY)) break;
          QY = this.state.doc.lineAt(bY.from)
        }
        return this.lineIndent(QY.from)
      }
      continue () {
        return OY(this.context.next, this.base, this.pos)
      }
    }

    function UY(YY, QY) {
      for (let bY = QY; bY; bY = bY.parent)
        if (YY == bY) return !0;
      return !1
    }

    function NY(YY) {
      let {
        closing: QY,
        align: bY = !0,
        units: lY = 1
      } = YY;
      return YY => IY(YY, bY, lY, QY)
    }

    function IY(YY, QY, bY, lY, HY) {
      let vY = YY.textAfter,
        qY = vY.match(/^\s*/)[0].length,
        BY = lY && vY.slice(qY, qY + lY.length) == lY || HY == YY.pos + qY,
        VY = QY ? function(YY) {
          let QY = YY.node,
            bY = QY.childAfter(QY.from),
            lY = QY.lastChild;
          if (!bY) return null;
          let HY = YY.options.simulateBreak,
            vY = YY.state.doc.lineAt(bY.from),
            qY = null == HY || HY <= vY.from ? vY.to : Math.min(vY.to, HY);
          for (let BY = bY.to;;) {
            let YY = QY.childAfter(BY);
            if (!YY || YY == lY) return null;
            if (!YY.type.isSkipped) {
              if (YY.from >= qY) return null;
              let QY = /^ */.exec(vY.text.slice(bY.to - vY.from))[0].length;
              return {
                from: bY.from,
                to: bY.to + QY
              }
            }
            BY = YY.to
          }
        }(YY) : null;
      return VY ? BY ? YY.column(VY.from) : YY.column(VY.to) : YY.baseIndent + (BY ? 0 : YY.unit * bY)
    }
    const sY = YY => YY.baseIndent;

    function nY() {
      let {
        except: YY,
        units: QY = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return bY => {
        let lY = YY && YY.test(bY.textAfter);
        return bY.baseIndent + (lY ? 0 : QY * bY.unit)
      }
    }
    const MY = 200;

    function aY() {
      return vY.o.transactionFilter.of((YY => {
        if (!YY.docChanged || !YY.isUserEvent("input.type") && !YY.isUserEvent("input.complete")) return YY;
        let QY = YY.startState.languageDataAt("indentOnInput", YY.startState.selection.main.head);
        if (!QY.length) return YY;
        let bY = YY.newDoc,
          {
            head: lY
          } = YY.newSelection.main,
          HY = bY.lineAt(lY);
        if (lY > HY.from + MY) return YY;
        let vY = bY.sliceString(HY.from, lY);
        if (!QY.some((YY => YY.test(vY)))) return YY;
        let {
          state: qY
        } = YY, BY = -1, VY = [];
        for (let {
            head: yY
          }
          of qY.selection.TZ) {
          let YY = qY.doc.lineAt(yY);
          if (YY.from == BY) continue;
          BY = YY.from;
          let QY = zY(qY, YY.from);
          if (null == QY) continue;
          let bY = /^\s*/.exec(YY.text)[0],
            lY = gY(qY, QY);
          bY != lY && VY.push({
            from: YY.from,
            to: YY.from + bY.length,
            insert: lY
          })
        }
        return VY.length ? [YY, {
          changes: VY,
          sequential: !0
        }] : YY
      }))
    }
    const XY = vY.r.define(),
      TY = new HY.l;

    function RY(YY) {
      let QY = YY.firstChild,
        bY = YY.lastChild;
      return QY && QY.to < bY.from ? {
        from: QY.to,
        to: bY.type.isError ? YY.to : bY.from
      } : null
    }

    function SY(YY) {
      let QY = YY.lastChild;
      return QY && QY.to == YY.to && QY.type.isError
    }

    function JY(YY, QY, bY) {
      for (let lY of YY.facet(XY)) {
        let HY = lY(YY, QY, bY);
        if (HY) return HY
      }
      return function(YY, QY, bY) {
        let lY = FY(YY);
        if (lY.length < bY) return null;
        let HY = null;
        for (let vY = lY.resolveStack(bY, 1); vY; vY = vY.next) {
          let qY = vY.node;
          if (qY.to <= bY || qY.from > bY) continue;
          if (HY && qY.from < QY) break;
          let BY = qY.type.prop(TY);
          if (BY && (qY.to < lY.length - 50 || lY.length == YY.doc.length || !SY(qY))) {
            let lY = BY(qY, YY);
            lY && lY.from <= bY && lY.from >= QY && lY.to > bY && (HY = lY)
          }
        }
        return HY
      }(YY, QY, bY)
    }

    function kY(YY, QY) {
      let bY = QY.mapPos(YY.from, 1),
        lY = QY.mapPos(YY.to, -1);
      return bY >= lY ? void 0 : {
        from: bY,
        to: lY
      }
    }
    const YQ = vY.F.define({
        map: kY
      }),
      QQ = vY.F.define({
        map: kY
      });

    function bQ(YY) {
      let QY = [];
      for (let {
          head: bY
        }
        of YY.state.selection.TZ) QY.some((YY => YY.from <= bY && YY.to >= bY)) || QY.push(YY.lineBlockAt(bY));
      return QY
    }
    const lQ = vY.G.define({
      create: () => qY.d.none,
      update(YY, QY) {
        QY.isUserEvent("delete") && QY.changes.iterChangedRanges(((QY, bY) => YY = HQ(YY, QY, bY))), YY = YY.map(QY.changes);
        for (let bY of QY.effects)
          if (bY.is(YQ) && !qQ(YY, bY.value.from, bY.value.to)) {
            let {
              preparePlaceholder: lY
            } = QY.state.facet(ZQ), HY = lY ? qY.d.replace({
              widget: new FQ(lY(QY.state, bY.value))
            }) : oQ;
            YY = YY.update({
              add: [HY.range(bY.value.from, bY.value.to)]
            })
          } else bY.is(QQ) && (YY = YY.update({
            filter: (YY, QY) => bY.value.from != YY || bY.value.to != QY,
            filterFrom: bY.value.from,
            filterTo: bY.value.to
          }));
        return QY.selection && (YY = HQ(YY, QY.selection.main.head)), YY
      },
      provide: YY => qY.i.cl.from(YY),
      toJSON(YY, QY) {
        let bY = [];
        return YY.between(0, QY.doc.length, ((YY, QY) => {
          bY.push(YY, QY)
        })), bY
      },
      fromJSON(YY) {
        if (!Array.isArray(YY) || YY.length % 2) throw new RangeError("Invalid JSON for fold state");
        let QY = [];
        for (let bY = 0; bY < YY.length;) {
          let lY = YY[bY++],
            HY = YY[bY++];
          if ("number" != typeof lY || "number" != typeof HY) throw new RangeError("Invalid JSON for fold state");
          QY.push(oQ.range(lY, HY))
        }
        return qY.d.set(QY, !0)
      }
    });

    function HQ(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QY,
        lY = !1;
      return YY.between(QY, bY, ((YY, HY) => {
        YY < bY && HY > QY && (lY = !0)
      })), lY ? YY.update({
        filterFrom: QY,
        filterTo: bY,
        filter: (YY, lY) => YY >= bY || lY <= QY
      }) : YY
    }

    function vQ(YY, QY, bY) {
      var lY;
      let HY = null;
      return null === (lY = YY.field(lQ, !1)) || void 0 === lY || lY.between(QY, bY, ((YY, QY) => {
        (!HY || HY.from > YY) && (HY = {
          from: YY,
          to: QY
        })
      })), HY
    }

    function qQ(YY, QY, bY) {
      let lY = !1;
      return YY.between(QY, QY, ((YY, HY) => {
        YY == QY && HY == bY && (lY = !0)
      })), lY
    }

    function BQ(YY, QY) {
      return YY.field(lQ, !1) ? QY : QY.concat(vY.F.appendConfig.of(fQ()))
    }

    function VQ(YY, QY) {
      let bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        lY = YY.state.doc.lineAt(QY.from).number,
        HY = YY.state.doc.lineAt(QY.to).number;
      return qY.i.announce.of(`${YY.state.phrase(bY?"Folded lines":"Unfolded lines")} ${lY} ${YY.state.phrase("to")} ${HY}.`)
    }
    const yQ = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: YY => {
          for (let QY of bQ(YY)) {
            let bY = JY(YY.state, QY.from, QY.to);
            if (bY) return YY.dispatch({
              effects: BQ(YY.state, [YQ.of(bY), VQ(YY, bY)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: YY => {
          if (!YY.state.field(lQ, !1)) return !1;
          let QY = [];
          for (let bY of bQ(YY)) {
            let lY = vQ(YY.state, bY.from, bY.to);
            lY && QY.push(QQ.of(lY), VQ(YY, lY, !1))
          }
          return QY.length && YY.dispatch({
            effects: QY
          }), QY.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: YY => {
          let {
            state: QY
          } = YY, bY = [];
          for (let lY = 0; lY < QY.doc.length;) {
            let HY = YY.lineBlockAt(lY),
              vY = JY(QY, HY.from, HY.to);
            vY && bY.push(YQ.of(vY)), lY = (vY ? YY.lineBlockAt(vY.to) : HY).to + 1
          }
          return bY.length && YY.dispatch({
            effects: BQ(YY.state, bY)
          }), !!bY.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: YY => {
          let QY = YY.state.field(lQ, !1);
          if (!QY || !QY.size) return !1;
          let bY = [];
          return QY.between(0, YY.state.doc.length, ((YY, QY) => {
            bY.push(QQ.of({
              from: YY,
              to: QY
            }))
          })), YY.dispatch({
            effects: bY
          }), !0
        }
      }],
      pQ = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      ZQ = vY.r.define({
        combine: YY => (0, vY.T)(YY, pQ)
      });

    function fQ(YY) {
      let QY = [lQ, DQ];
      return YY && QY.push(ZQ.of(YY)), QY
    }

    function CQ(YY, QY) {
      let {
        state: bY
      } = YY, lY = bY.facet(ZQ), HY = QY => {
        let bY = YY.lineBlockAt(YY.posAtDOM(QY.target)),
          lY = vQ(YY.state, bY.from, bY.to);
        lY && YY.dispatch({
          effects: QQ.of(lY)
        }), QY.preventDefault()
      };
      if (lY.placeholderDOM) return lY.placeholderDOM(YY, HY, QY);
      let vY = document.createElement("span");
      return vY.textContent = lY.placeholderText, vY.setAttribute("aria-label", bY.phrase("folded code")), vY.title = bY.phrase("unfold"), vY.className = "cm-foldPlaceholder", vY.onclick = HY, vY
    }
    const oQ = qY.d.replace({
      widget: new class extends qY.r {
        toDOM(YY) {
          return CQ(YY, null)
        }
      }
    });
    class FQ extends qY.r {
      constructor(YY) {
        super(), this.value = YY
      }
      eq(YY) {
        return this.value == YY.value
      }
      toDOM(YY) {
        return CQ(YY, this.value)
      }
    }
    const xQ = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class KQ extends qY.l {
      constructor(YY, QY) {
        super(), this.config = YY, this.open = QY
      }
      eq(YY) {
        return this.config == YY.config && this.open == YY.open
      }
      toDOM(YY) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let QY = document.createElement("span");
        return QY.textContent = this.open ? this.config.openText : this.config.closedText, QY.title = YY.state.phrase(this.open ? "Fold line" : "Unfold line"), QY
      }
    }

    function eQ() {
      let YY = {
          ...xQ,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        QY = new KQ(YY, !0),
        bY = new KQ(YY, !1),
        lY = qY.p.fromClass(class {
          constructor(YY) {
            this.from = YY.viewport.from, this.markers = this.buildMarkers(YY)
          }
          update(QY) {
            (QY.docChanged || QY.viewportChanged || QY.startState.facet(jY) != QY.state.facet(jY) || QY.startState.field(lQ, !1) != QY.state.field(lQ, !1) || FY(QY.startState) != FY(QY.state) || YY.foldingChanged(QY)) && (this.markers = this.buildMarkers(QY.view))
          }
          buildMarkers(YY) {
            let lY = new vY.y;
            for (let HY of YY.viewportLineBlocks) {
              let vY = vQ(YY.state, HY.from, HY.to) ? bY : JY(YY.state, HY.from, HY.to) ? QY : null;
              vY && lY.add(HY.from, HY.from, vY)
            }
            return lY.finish()
          }
        }),
        {
          domEventHandlers: HY
        } = YY;
      return [lY, (0, qY.F)({
        class: "cm-foldGutter",
        markers(YY) {
          var QY;
          return (null === (QY = YY.plugin(lY)) || void 0 === QY ? void 0 : QY.markers) || vY.z.empty
        },
        initialSpacer: () => new KQ(YY, !1),
        domEventHandlers: {
          ...HY,
          click: (YY, QY, bY) => {
            if (HY.click && HY.click(YY, QY, bY)) return !0;
            let lY = vQ(YY.state, QY.from, QY.to);
            if (lY) return YY.dispatch({
              effects: QQ.of(lY)
            }), !0;
            let vY = JY(YY.state, QY.from, QY.to);
            return !!vY && (YY.dispatch({
              effects: YQ.of(vY)
            }), !0)
          }
        }
      }), fQ()]
    }
    const DQ = qY.i.baseTheme({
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
    class GQ {
      constructor(YY, QY) {
        let bY;

        function lY(YY) {
          let QY = VY.b.newName();
          return (bY || (bY = Object.create(null)))["." + QY] = YY, QY
        }
        this.specs = YY;
        const HY = "string" == typeof QY.all ? QY.all : QY.all ? lY(QY.all) : void 0,
          vY = QY.scope;
        this.scope = vY instanceof fY ? YY => YY.prop(yY) == vY.data : vY ? YY => YY == vY : void 0, this.style = (0, BY.f)(YY.map((YY => ({
          tag: YY.tag,
          class: YY.class || lY(Object.assign({}, YY, {
            tag: null
          }))
        }))), {
          all: HY
        }).style, this.module = bY ? new VY.b(bY) : null, this.themeType = QY.themeType
      }
      static define(YY, QY) {
        return new GQ(YY, QY || {})
      }
    }
    const AQ = vY.r.define(),
      LQ = vY.r.define({
        combine: YY => YY.length ? [YY[0]] : null
      });

    function mQ(YY) {
      let QY = YY.facet(AQ);
      return QY.length ? QY : YY.facet(LQ)
    }

    function PQ(YY, QY) {
      let bY, lY = [jQ];
      return YY instanceof GQ && (YY.module && lY.push(qY.i.styleModule.of(YY.module)), bY = YY.themeType), (null === QY || void 0 === QY ? void 0 : QY.fallback) ? lY.push(LQ.of(YY)) : bY ? lY.push(AQ.computeN([qY.i.darkTheme], (QY => QY.facet(qY.i.darkTheme) == ("dark" == bY) ? [YY] : []))) : lY.push(AQ.of(YY)), lY
    }
    class rQ {
      constructor(YY) {
        this.markCache = Object.create(null), this.tree = FY(YY.state), this.cl = this.buildDeco(YY, mQ(YY.state)), this.decoratedTo = YY.viewport.to
      }
      update(YY) {
        let QY = FY(YY.state),
          bY = mQ(YY.state),
          lY = bY != mQ(YY.startState),
          {
            viewport: HY
          } = YY.view,
          vY = YY.changes.mapPos(this.decoratedTo, 1);
        QY.length < HY.to && !lY && QY.type == this.tree.type && vY >= HY.to ? (this.cl = this.cl.map(YY.changes), this.decoratedTo = vY) : (QY != this.tree || YY.viewportChanged || lY) && (this.tree = QY, this.cl = this.buildDeco(YY.view, bY), this.decoratedTo = HY.to)
      }
      buildDeco(YY, QY) {
        if (!QY || !this.tree.length) return qY.d.none;
        let bY = new vY.y;
        for (let {
            from: lY,
            to: HY
          }
          of YY.sHY)(0, BY.c)(this.tree, QY, ((YY, QY, lY) => {
          bY.add(YY, QY, this.markCache[lY] || (this.markCache[lY] = qY.d.mark({
            class: lY
          })))
        }), lY, HY);
        return bY.finish()
      }
    }
    const jQ = vY.v.high(qY.p.fromClass(rQ, {
        cl: YY => YY.cl
      })),
      cQ = GQ.define([{
        tag: BY.g.meta,
        color: "#404740"
      }, {
        tag: BY.g.link,
        textDecoration: "underline"
      }, {
        tag: BY.g.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: BY.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: BY.g.strong,
        fontWeight: "bold"
      }, {
        tag: BY.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: BY.g.keyword,
        color: "#708"
      }, {
        tag: [BY.g.atom, BY.g.bool, BY.g.url, BY.g.contentSeparator, BY.g.labelName],
        color: "#219"
      }, {
        tag: [BY.g.literal, BY.g.inserted],
        color: "#164"
      }, {
        tag: [BY.g.string, BY.g.deleted],
        color: "#a11"
      }, {
        tag: [BY.g.regexp, BY.g.escape, BY.g.special(BY.g.string)],
        color: "#e40"
      }, {
        tag: BY.g.definition(BY.g.variableName),
        color: "#00f"
      }, {
        tag: BY.g.local(BY.g.variableName),
        color: "#30a"
      }, {
        tag: [BY.g.typeName, BY.g.namespace],
        color: "#085"
      }, {
        tag: BY.g.className,
        color: "#167"
      }, {
        tag: [BY.g.special(BY.g.variableName), BY.g.macroName],
        color: "#256"
      }, {
        tag: BY.g.definition(BY.g.propertyName),
        color: "#00c"
      }, {
        tag: BY.g.comment,
        color: "#940"
      }, {
        tag: BY.g.invalid,
        color: "#f00"
      }]),
      hQ = qY.i.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      wQ = 1e4,
      dQ = "()[]{}",
      gQ = vY.r.define({
        combine: YY => (0, vY.T)(YY, {
          afterCursor: !0,
          brackets: dQ,
          maxScanDistance: wQ,
          renderMatch: uQ
        })
      }),
      zQ = qY.d.mark({
        class: "cm-matchingBracket"
      }),
      iQ = qY.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function uQ(YY) {
      let QY = [],
        bY = YY.matched ? zQ : iQ;
      return QY.push(bY.range(YY.start.from, YY.start.to)), YY.end && QY.push(bY.range(YY.end.from, YY.end.to)), QY
    }

    function OQ(YY) {
      let QY = [],
        bY = YY.facet(gQ);
      for (let lY of YY.selection.TZ) {
        if (!lY.empty) continue;
        let HY = IQ(YY, lY.head, -1, bY) || lY.head > 0 && IQ(YY, lY.head - 1, 1, bY) || bY.afterCursor && (IQ(YY, lY.head, 1, bY) || lY.head < YY.doc.length && IQ(YY, lY.head + 1, -1, bY));
        HY && (QY = QY.concat(bY.renderMatch(HY, YY)))
      }
      return qY.d.set(QY, !0)
    }
    const WQ = [qY.p.fromClass(class {
      constructor(YY) {
        this.paused = !1, this.cl = OQ(YY.state)
      }
      update(YY) {
        (YY.docChanged || YY.selectionSet || this.paused) && (YY.view.composing ? (this.cl = this.cl.map(YY.changes), this.paused = !0) : (this.cl = OQ(YY.state), this.paused = !1))
      }
    }, {
      cl: YY => YY.cl
    }), hQ];

    function tQ() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [gQ.of(YY), WQ]
    }
    const EQ = new HY.l;

    function UQ(YY, QY, bY) {
      let lY = YY.prop(QY < 0 ? HY.l.openedBy : HY.l.closedBy);
      if (lY) return lY;
      if (1 == YY.name.length) {
        let lY = bY.indexOf(YY.name);
        if (lY > -1 && lY % 2 == (QY < 0 ? 1 : 0)) return [bY[lY + QY]]
      }
      return null
    }

    function NQ(YY) {
      let QY = YY.type.prop(EQ);
      return QY ? QY(YY.node) : YY
    }

    function IQ(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        HY = lY.maxScanDistance || wQ,
        vY = lY.brackets || dQ,
        qY = FY(YY),
        BY = qY.resolveInner(QY, bY);
      for (let VY = BY; VY; VY = VY.parent) {
        let lY = UQ(VY.type, bY, vY);
        if (lY && VY.from < VY.to) {
          let HY = NQ(VY);
          if (HY && (bY > 0 ? QY >= HY.from && QY < HY.to : QY > HY.from && QY <= HY.to)) return sQ(YY, QY, bY, VY, HY, lY, vY)
        }
      }
      return function(YY, QY, bY, lY, HY, vY, qY) {
        if (bY < 0 ? !QY : QY == YY.doc.length) return null;
        let BY = bY < 0 ? YY.sliceDoc(QY - 1, QY) : YY.sliceDoc(QY, QY + 1),
          VY = qY.indexOf(BY);
        if (VY < 0 || VY % 2 == 0 != bY > 0) return null;
        let yY = {
            from: bY < 0 ? QY - 1 : QY,
            to: bY > 0 ? QY + 1 : QY
          },
          pY = YY.doc.iterRange(QY, bY > 0 ? YY.doc.length : 0),
          ZY = 0;
        for (let fY = 0; !pY.next().done && fY <= vY;) {
          let YY = pY.value;
          bY < 0 && (fY += YY.length);
          let vY = QY + fY * bY;
          for (let QY = bY > 0 ? 0 : YY.length - 1, BY = bY > 0 ? YY.length : -1; QY != BY; QY += bY) {
            let BY = qY.indexOf(YY[QY]);
            if (!(BY < 0 || lY.resolveInner(vY + QY, 1).type != HY))
              if (BY % 2 == 0 == bY > 0) ZY++;
              else {
                if (1 == ZY) return {
                  start: yY,
                  end: {
                    from: vY + QY,
                    to: vY + QY + 1
                  },
                  matched: BY >> 1 == VY >> 1
                };
                ZY--
              }
          }
          bY > 0 && (fY += YY.length)
        }
        return pY.done ? {
          start: yY,
          matched: !1
        } : null
      }(YY, QY, bY, qY, BY.type, HY, vY)
    }

    function sQ(YY, QY, bY, lY, HY, vY, qY) {
      let BY = lY.parent,
        VY = {
          from: HY.from,
          to: HY.to
        },
        yY = 0,
        pY = null === BY || void 0 === BY ? void 0 : BY.cursor();
      if (pY && (bY < 0 ? pY.childBefore(lY.from) : pY.childAfter(lY.to)))
        do {
          if (bY < 0 ? pY.to <= lY.from : pY.from >= lY.to) {
            if (0 == yY && vY.indexOf(pY.type.name) > -1 && pY.from < pY.to) {
              let YY = NQ(pY);
              return {
                start: VY,
                end: YY ? {
                  from: YY.from,
                  to: YY.to
                } : void 0,
                matched: !0
              }
            }
            if (UQ(pY.type, bY, qY)) yY++;
            else if (UQ(pY.type, -bY, qY)) {
              if (0 == yY) {
                let YY = NQ(pY);
                return {
                  start: VY,
                  end: YY && YY.from < YY.to ? {
                    from: YY.from,
                    to: YY.to
                  } : void 0,
                  matched: !1
                }
              }
              yY--
            }
          }
        } while (bY < 0 ? pY.prevSibling() : pY.nextSibling());
      return {
        start: VY,
        matched: !1
      }
    }
    const nQ = Object.create(null),
      MQ = [HY.o.none],
      aQ = [],
      XQ = Object.create(null),
      TQ = Object.create(null);
    for (let [JQ, kQ] of [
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
      ]) TQ[JQ] = SQ(nQ, kQ);

    function RQ(YY, QY) {
      aQ.indexOf(YY) > -1 || (aQ.push(YY), console.warn(QY))
    }

    function SQ(YY, QY) {
      let bY = [];
      for (let HY of QY.split(" ")) {
        let QY = [];
        for (let bY of HY.split(".")) {
          let lY = YY[bY] || BY.g[bY];
          lY ? "function" == typeof lY ? QY.length ? QY = QY.map(lY) : RQ(bY, `Modifier ${bY} used at start of tag`) : QY.length ? RQ(bY, `Tag ${bY} used as modifier`) : QY = Array.isArray(lY) ? lY : [lY] : RQ(bY, `Unknown highlighting tag ${bY}`)
        }
        for (let YY of QY) bY.push(YY)
      }
      if (!bY.length) return 0;
      let lY = QY.replace(/ /g, "_"),
        vY = lY + " " + bY.map((YY => YY.id)),
        qY = XQ[vY];
      if (qY) return qY.id;
      let VY = XQ[vY] = HY.o.define({
        id: MQ.length,
        name: lY,
        props: [(0, BY.d)({
          [lY]: bY
        })]
      });
      return MQ.push(VY), VY.id
    }
    qY.f.RTL, qY.f.LTR
  },
  54848: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => DY,
      h: () => mY
    });
    var lY = bY(54805),
      HY = bY(54799),
      vY = bY(54817);
    class qY {
      constructor(YY, QY, bY) {
        this.from = YY, this.to = QY, this.diagnostic = bY
      }
    }
    class BY {
      constructor(YY, QY, bY) {
        this.diagnostics = YY, this.panel = QY, this.selected = bY
      }
      static init(YY, QY, bY) {
        let vY = bY.facet(AY).markerFilter;
        vY && (YY = vY(YY, bY));
        let qY = YY.slice().sort(((YY, QY) => YY.from - QY.from || YY.to - QY.to)),
          yY = new HY.y,
          pY = [],
          ZY = 0,
          fY = bY.doc.iter(),
          CY = 0,
          oY = bY.doc.length;
        for (let HY = 0;;) {
          let YY, QY, bY = HY == qY.length ? null : qY[HY];
          if (!bY && !pY.length) break;
          if (pY.length) YY = ZY, QY = pY.reduce(((YY, QY) => Math.min(YY, QY.to)), bY && bY.from > YY ? bY.from : 1e8);
          else {
            if (YY = bY.from, YY > oY) break;
            QY = bY.to, pY.push(bY), HY++
          }
          for (; HY < qY.length;) {
            let bY = qY[HY];
            if (bY.from != YY || !(bY.to > bY.from || bY.to == YY)) {
              QY = Math.min(bY.from, QY);
              break
            }
            pY.push(bY), HY++, QY = Math.min(bY.to, QY)
          }
          QY = Math.min(QY, oY);
          let vY = !1;
          if (pY.some((bY => bY.from == YY && (bY.to == QY || QY == oY))) && (vY = YY == QY, !vY && QY - YY < 10)) {
            let bY = YY - (CY + fY.value.length);
            bY > 0 && (fY.next(bY), CY = YY);
            for (let lY = YY;;) {
              if (lY >= QY) {
                vY = !0;
                break
              }
              if (!fY.lineBreak && CY + fY.value.length > lY) break;
              lY = CY + fY.value.length, CY += fY.value.length, fY.next()
            }
          }
          let BY = iY(pY);
          if (vY) yY.add(YY, YY, lY.d.widget({
            widget: new jY(BY),
            diagnostics: pY.slice()
          }));
          else {
            let bY = pY.reduce(((YY, QY) => QY.markClass ? YY + " " + QY.markClass : YY), "");
            yY.add(YY, QY, lY.d.mark({
              class: "cm-lintRange cm-lintRange-" + BY + bY,
              diagnostics: pY.slice(),
              inclusiveEnd: pY.some((YY => YY.to > QY))
            }))
          }
          if (ZY = QY, ZY == oY) break;
          for (let lY = 0; lY < pY.length; lY++) pY[lY].to <= ZY && pY.splice(lY--, 1)
        }
        let FY = yY.finish();
        return new BY(FY, QY, VY(FY))
      }
    }

    function VY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        lY = null;
      return YY.between(bY, 1e9, ((YY, bY, HY) => {
        let {
          spec: vY
        } = HY;
        if (!(QY && vY.diagnostics.indexOf(QY) < 0))
          if (lY) {
            if (vY.diagnostics.indexOf(lY.diagnostic) < 0) return !1;
            lY = new qY(lY.from, bY, lY.diagnostic)
          } else lY = new qY(YY, bY, QY || vY.diagnostics[0])
      })), lY
    }

    function yY(YY, QY) {
      let bY = QY.pos,
        lY = QY.end || bY,
        HY = YY.state.facet(AY).hideOn(YY, bY, lY);
      if (null != HY) return HY;
      let vY = YY.startState.doc.lineAt(QY.pos);
      return !(!YY.effects.some((YY => YY.is(ZY))) && !YY.changes.touchesRange(vY.from, Math.max(vY.to, lY)))
    }

    function pY(YY, QY) {
      return YY.field(oY, !1) ? QY : QY.concat(HY.F.appendConfig.of(uY))
    }
    const ZY = HY.F.define(),
      fY = HY.F.define(),
      CY = HY.F.define(),
      oY = HY.G.define({
        create: () => new BY(lY.d.none, null, null),
        update(YY, QY) {
          if (QY.docChanged && YY.diagnostics.size) {
            let bY = YY.diagnostics.map(QY.changes),
              lY = null,
              HY = YY.panel;
            if (YY.selected) {
              let HY = QY.changes.mapPos(YY.selected.from, 1);
              lY = VY(bY, YY.selected.diagnostic, HY) || VY(bY, null, HY)
            }!bY.size && HY && QY.state.facet(AY).autoPanel && (HY = null), YY = new BY(bY, HY, lY)
          }
          for (let bY of QY.effects)
            if (bY.is(ZY)) {
              let lY = QY.state.facet(AY).autoPanel ? bY.value.length ? hY.open : null : YY.panel;
              YY = BY.init(bY.value, lY, QY.state)
            } else bY.is(fY) ? YY = new BY(YY.diagnostics, bY.value ? hY.open : null, YY.selected) : bY.is(CY) && (YY = new BY(YY.diagnostics, YY.panel, bY.value));
          return YY
        },
        provide: YY => [lY.eb.from(YY, (YY => YY.panel)), lY.i.cl.from(YY, (YY => YY.diagnostics))]
      });
    const FY = lY.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function xY(YY, QY, bY) {
      let lY, {
          diagnostics: HY
        } = YY.state.field(oY),
        vY = -1,
        qY = -1;
      HY.between(QY - (bY < 0 ? 1 : 0), QY + (bY > 0 ? 1 : 0), ((YY, HY, BY) => {
        let {
          spec: VY
        } = BY;
        if (QY >= YY && QY <= HY && (YY == HY || (QY > YY || bY > 0) && (QY < HY || bY < 0))) return lY = VY.diagnostics, vY = YY, qY = HY, !1
      }));
      let BY = YY.state.facet(AY).tooltipFilter;
      return lY && BY && (lY = BY(lY, YY.state)), lY ? {
        pos: vY,
        end: qY,
        above: YY.state.doc.lineAt(vY).to < qY,
        create: () => ({
          dom: KY(YY, lY)
        })
      } : null
    }

    function KY(YY, QY) {
      return (0, vY.b)("ul", {
        class: "cm-tooltip-lint"
      }, QY.map((QY => rY(YY, QY, !1))))
    }
    const eY = YY => {
        let QY = YY.state.field(oY, !1);
        return !(!QY || !QY.panel) && (YY.dispatch({
          effects: fY.of(!1)
        }), !0)
      },
      DY = [{
        key: "Mod-Shift-m",
        run: YY => {
          let QY = YY.state.field(oY, !1);
          QY && QY.panel || YY.dispatch({
            effects: pY(YY.state, [fY.of(!0)])
          });
          let bY = (0, lY.A)(YY, hY.open);
          return bY && bY.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: YY => {
          let QY = YY.state.field(oY, !1);
          if (!QY) return !1;
          let bY = YY.state.selection.main,
            lY = VY(QY.diagnostics, null, bY.to + 1);
          return !(!lY && (lY = VY(QY.diagnostics, null, 0), !lY || lY.from == bY.from && lY.to == bY.to)) && (YY.dispatch({
            selection: {
              anchor: lY.from,
              head: lY.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      GY = lY.p.fromClass(class {
        constructor(YY) {
          this.view = YY, this.timeout = -1, this.set = !0;
          let {
            delay: QY
          } = YY.state.facet(AY);
          this.lintTime = Date.now() + QY, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, QY)
        }
        run() {
          clearTimeout(this.timeout);
          let YY = Date.now();
          if (YY < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - YY);
          else {
            this.set = !1;
            let {
              state: YY
            } = this.view, {
              sources: QY
            } = YY.facet(AY);
            QY.length && function(YY, QY, bY) {
              let lY = [],
                HY = -1;
              for (let vY of YY) vY.then((bY => {
                lY.push(bY), clearTimeout(HY), lY.length == YY.length ? QY(lY) : HY = setTimeout((() => QY(lY)), 200)
              }), bY)
            }(QY.map((YY => Promise.resolve(YY(this.view)))), (QY => {
              this.view.state.doc == YY.doc && this.view.dispatch(function(YY, QY) {
                return {
                  effects: pY(YY, [ZY.of(QY)])
                }
              }(this.view.state, QY.reduce(((YY, QY) => YY.concat(QY)))))
            }), (YY => {
              (0, lY.X)(this.view.state, YY)
            }))
          }
        }
        update(YY) {
          let QY = YY.state.facet(AY);
          (YY.docChanged || QY != YY.startState.facet(AY) || QY.needsRefresh && QY.needsRefresh(YY)) && (this.lintTime = Date.now() + QY.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, QY.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const AY = HY.r.define({
      combine: YY => ({
        sources: YY.map((YY => YY.source)).filter((YY => null != YY)),
        ...(0, HY.T)(YY.map((YY => YY.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: LY,
          tooltipFilter: LY,
          needsRefresh: (YY, QY) => YY ? QY ? bY => YY(bY) || QY(bY) : YY : QY,
          hideOn: (YY, QY) => YY ? QY ? (bY, lY, HY) => YY(bY, lY, HY) || QY(bY, lY, HY) : YY : QY,
          autoPanel: (YY, QY) => YY || QY
        })
      })
    });

    function LY(YY, QY) {
      return YY ? QY ? (bY, lY) => QY(YY(bY, lY), lY) : YY : QY
    }

    function mY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [AY.of({
        source: YY,
        config: QY
      }), GY, uY]
    }

    function PY(YY) {
      let QY = [];
      if (YY) YY: for (let {
          name: bY
        }
        of YY) {
        for (let YY = 0; YY < bY.length; YY++) {
          let lY = bY[YY];
          if (/[a-zA-Z]/.test(lY) && !QY.some((YY => YY.toLowerCase() == lY.toLowerCase()))) {
            QY.push(lY);
            continue YY
          }
        }
        QY.push("")
      }
      return QY
    }

    function rY(YY, QY, bY) {
      var lY;
      let HY = bY ? PY(QY.actions) : [];
      return (0, vY.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + QY.severity
      }, (0, vY.b)("span", {
        class: "cm-diagnosticText"
      }, QY.renderMessage ? QY.renderMessage(YY) : QY.message), null === (lY = QY.actions) || void 0 === lY ? void 0 : lY.map(((bY, lY) => {
        let qY = !1,
          BY = lY => {
            if (lY.preventDefault(), qY) return;
            qY = !0;
            let HY = VY(YY.state.field(oY).diagnostics, QY);
            HY && bY.apply(YY, HY.from, HY.to)
          },
          {
            name: yY
          } = bY,
          pY = HY[lY] ? yY.indexOf(HY[lY]) : -1,
          ZY = pY < 0 ? yY : [yY.slice(0, pY), (0, vY.b)("u", yY.slice(pY, pY + 1)), yY.slice(pY + 1)],
          fY = bY.markClass ? " " + bY.markClass : "";
        return (0, vY.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + fY,
          onclick: BY,
          onmousedown: BY,
          "aria-label": ` Action: ${yY}${pY<0?"":` (access key "${HY[lY]})"`}.`
        }, ZY)
      })), QY.source && (0, vY.b)("div", {
        class: "cm-diagnosticSource"
      }, QY.source))
    }
    class jY extends lY.r {
      constructor(YY) {
        super(), this.sev = YY
      }
      eq(YY) {
        return YY.sev == this.sev
      }
      toDOM() {
        return (0, vY.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class cY {
      constructor(YY, QY) {
        this.diagnostic = QY, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = rY(YY, QY, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class hY {
      constructor(YY) {
        this.view = YY, this.items = [];
        this.list = (0, vY.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: QY => {
            if (!(QY.ctrlKey || QY.altKey || QY.metaKey)) {
              if (27 == QY.keyCode) eY(this.view), this.view.focus();
              else if (38 == QY.keyCode || 33 == QY.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == QY.keyCode || 34 == QY.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == QY.keyCode) this.moveSelection(0);
              else if (35 == QY.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == QY.keyCode) this.view.focus();
              else {
                if (!(QY.keyCode >= 65 && QY.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: bY
                  } = this.items[this.selectedIndex], lY = PY(bY.actions);
                  for (let HY = 0; HY < lY.length; HY++)
                    if (lY[HY].toUpperCase().charCodeAt(0) == QY.keyCode) {
                      let QY = VY(this.view.state.field(oY).diagnostics, bY);
                      QY && bY.actions[HY].apply(YY, QY.from, QY.to)
                    }
                }
              }
              QY.preventDefault()
            }
          },
          onclick: YY => {
            for (let QY = 0; QY < this.items.length; QY++) this.items[QY].dom.contains(YY.target) && this.moveSelection(QY)
          }
        }), this.dom = (0, vY.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, vY.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => eY(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let YY = this.view.state.field(oY).selected;
        if (!YY) return -1;
        for (let QY = 0; QY < this.items.length; QY++)
          if (this.items[QY].diagnostic == YY.diagnostic) return QY;
        return -1
      }
      update() {
        let {
          diagnostics: YY,
          selected: QY
        } = this.view.state.field(oY), bY = 0, lY = !1, HY = null, vY = new Set;
        for (YY.between(0, this.view.state.doc.length, ((YY, qY, BY) => {
            let {
              spec: VY
            } = BY;
            for (let yY of VY.diagnostics) {
              if (vY.has(yY)) continue;
              vY.add(yY);
              let YY, qY = -1;
              for (let QY = bY; QY < this.items.length; QY++)
                if (this.items[QY].diagnostic == yY) {
                  qY = QY;
                  break
                } qY < 0 ? (YY = new cY(this.view, yY), this.items.splice(bY, 0, YY), lY = !0) : (YY = this.items[qY], qY > bY && (this.items.splice(bY, qY - bY), lY = !0)), QY && YY.diagnostic == QY.diagnostic ? YY.dom.hasAttribute("aria-selected") || (YY.dom.setAttribute("aria-selected", "true"), HY = YY) : YY.dom.hasAttribute("aria-selected") && YY.dom.removeAttribute("aria-selected"), bY++
            }
          })); bY < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) lY = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new cY(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), lY = !0), HY ? (this.list.setAttribute("aria-activedescendant", HY.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: HY.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: YY => {
            let {
              sel: QY,
              panel: bY
            } = YY, lY = bY.height / this.list.offsetHeight;
            QY.top < bY.top ? this.list.scrollTop -= (bY.top - QY.top) / lY : QY.bottom > bY.bottom && (this.list.scrollTop += (QY.bottom - bY.bottom) / lY)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), lY && this.sync()
      }
      sync() {
        let YY = this.list.firstChild;

        function QY() {
          let QY = YY;
          YY = QY.nextSibling, QY.remove()
        }
        for (let bY of this.items)
          if (bY.dom.parentNode == this.list) {
            for (; YY != bY.dom;) QY();
            YY = bY.dom.nextSibling
          } else this.list.insertBefore(bY.dom, YY);
        for (; YY;) QY()
      }
      moveSelection(YY) {
        if (this.selectedIndex < 0) return;
        let QY = VY(this.view.state.field(oY).diagnostics, this.items[YY].diagnostic);
        QY && this.view.dispatch({
          selection: {
            anchor: QY.from,
            head: QY.to
          },
          scrollIntoView: !0,
          effects: CY.of(QY)
        })
      }
      static open(YY) {
        return new hY(YY)
      }
    }

    function wY(YY) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(YY)}</svg>')`
    }

    function dY(YY) {
      return wY(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${YY}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const gY = lY.i.baseTheme({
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
        backgroundImage: dY("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: dY("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: dY("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: dY("#66d")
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

    function zY(YY) {
      return "error" == YY ? 4 : "warning" == YY ? 3 : "info" == YY ? 2 : 1
    }

    function iY(YY) {
      let QY = "hint",
        bY = 1;
      for (let lY of YY) {
        let YY = zY(lY.severity);
        YY > bY && (bY = YY, QY = lY.severity)
      }
      return QY
    }
    lY.l;
    const uY = [oY, lY.i.cl.compute([oY], (YY => {
      let {
        selected: QY,
        panel: bY
      } = YY.field(oY);
      return QY && bY && QY.from != QY.to ? lY.d.set([FY.range(QY.from, QY.to)]) : lY.d.none
    })), (0, lY.N)(xY, {
      hideOn: yY
    }), gY]
  },
  54846: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => JY,
      e: () => KY,
      f: () => kY
    });
    var lY = bY(54805),
      HY = bY(54799),
      vY = bY(54817);
    const qY = "function" == typeof String.prototype.normalize ? YY => YY.normalize("NFKD") : YY => YY;
    class BY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YY.length,
          HY = arguments.length > 4 ? arguments[4] : void 0,
          vY = arguments.length > 5 ? arguments[5] : void 0;
        this.test = vY, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = YY.iterRange(bY, lY), this.bufferStart = bY, this.normalize = HY ? YY => HY(qY(YY)) : qY, this.query = this.normalize(QY)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, HY.O)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let YY = this.peek();
          if (YY < 0) return this.done = !0, this;
          let QY = (0, HY.$)(YY),
            bY = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, HY.Q)(YY);
          let lY = this.normalize(QY);
          if (lY.length)
            for (let HY = 0, vY = bY;; HY++) {
              let YY = lY.charCodeAt(HY),
                qY = this.match(YY, vY, this.bufferPos + this.bufferStart);
              if (HY == lY.length - 1) {
                if (qY) return this.value = qY, this;
                break
              }
              vY == bY && HY < QY.length && QY.charCodeAt(HY) == YY && vY++
            }
        }
      }
      match(YY, QY, bY) {
        let lY = null;
        for (let HY = 0; HY < this.matches.length; HY += 2) {
          let QY = this.matches[HY],
            vY = !1;
          this.query.charCodeAt(QY) == YY && (QY == this.query.length - 1 ? lY = {
            from: this.matches[HY + 1],
            to: bY
          } : (this.matches[HY]++, vY = !0)), vY || (this.matches.splice(HY, 2), HY -= 2)
        }
        return this.query.charCodeAt(0) == YY && (1 == this.query.length ? lY = {
          from: QY,
          to: bY
        } : this.matches.push(1, QY)), lY && this.test && !this.test(lY.from, lY.to, this.buffer, this.bufferStart) && (lY = null), lY
      }
    }
    "undefined" != typeof Symbol && (BY.prototype[Symbol.iterator] = function() {
      return this
    });
    const VY = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      yY = "gm" + (null == /x/.unicode ? "" : "u");
    class pY {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : YY.length;
        if (this.text = YY, this.to = HY, this.curLine = "", this.done = !1, this.value = VY, /\\[sWDnr]|\n|\r|\[\^/.test(QY)) return new CY(YY, QY, bY, lY, HY);
        this.re = new RegExp(QY, yY + ((null === bY || void 0 === bY ? void 0 : bY.ignoreCase) ? "i" : "")), this.test = null === bY || void 0 === bY ? void 0 : bY.test, this.iter = YY.iter();
        let vY = YY.lineAt(lY);
        this.curLineStart = vY.from, this.matchPos = oY(YY, lY), this.getLine(this.curLineStart)
      }
      getLine(YY) {
        this.iter.next(YY), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let YY = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = YY;
          let QY = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (QY) {
            let bY = this.curLineStart + QY.index,
              lY = bY + QY[0].length;
            if (this.matchPos = oY(this.text, lY + (bY == lY ? 1 : 0)), bY == this.curLineStart + this.curLine.length && this.nextLine(), (bY < lY || bY > this.value.to) && (!this.test || this.test(bY, lY, QY))) return this.value = {
              from: bY,
              to: lY,
              match: QY
            }, this;
            YY = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), YY = 0
          }
        }
      }
    }
    const ZY = new WeakMap;
    class fY {
      constructor(YY, QY) {
        this.from = YY, this.text = QY
      }
      get to() {
        return this.from + this.text.length
      }
      static get(YY, QY, bY) {
        let lY = ZY.get(YY);
        if (!lY || lY.from >= bY || lY.to <= QY) {
          let lY = new fY(QY, YY.sliceString(QY, bY));
          return ZY.set(YY, lY), lY
        }
        if (lY.from == QY && lY.to == bY) return lY;
        let {
          text: HY,
          from: vY
        } = lY;
        return vY > QY && (HY = YY.sliceString(QY, vY) + HY, vY = QY), lY.to < bY && (HY += YY.sliceString(lY.to, bY)), ZY.set(YY, new fY(vY, HY)), new fY(QY, HY.slice(QY - vY, bY - vY))
      }
    }
    class CY {
      constructor(YY, QY, bY, lY, HY) {
        this.text = YY, this.to = HY, this.done = !1, this.value = VY, this.matchPos = oY(YY, lY), this.re = new RegExp(QY, yY + ((null === bY || void 0 === bY ? void 0 : bY.ignoreCase) ? "i" : "")), this.test = null === bY || void 0 === bY ? void 0 : bY.test, this.flat = fY.get(YY, lY, this.chunkEnd(lY + 5e3))
      }
      chunkEnd(YY) {
        return YY >= this.to ? this.to : this.text.lineAt(YY).to
      }
      next() {
        for (;;) {
          let YY = this.re.lastIndex = this.matchPos - this.flat.from,
            QY = this.re.exec(this.flat.text);
          if (QY && !QY[0] && QY.index == YY && (this.re.lastIndex = YY + 1, QY = this.re.exec(this.flat.text)), QY) {
            let YY = this.flat.from + QY.index,
              bY = YY + QY[0].length;
            if ((this.flat.to >= this.to || QY.index + QY[0].length <= this.flat.text.length - 10) && (!this.test || this.test(YY, bY, QY))) return this.value = {
              from: YY,
              to: bY,
              match: QY
            }, this.matchPos = oY(this.text, bY + (YY == bY ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = fY.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function oY(YY, QY) {
      if (QY >= YY.length) return QY;
      let bY, lY = YY.lineAt(QY);
      for (; QY < lY.to && (bY = lY.text.charCodeAt(QY - lY.from)) >= 56320 && bY < 57344;) QY++;
      return QY
    }
    "undefined" != typeof Symbol && (pY.prototype[Symbol.iterator] = CY.prototype[Symbol.iterator] = function() {
      return this
    });
    const FY = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      xY = HY.r.define({
        combine: YY => (0, HY.T)(YY, FY, {
          highlightWordAroundCursor: (YY, QY) => YY || QY,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function KY(YY) {
      let QY = [LY, AY];
      return YY && QY.push(xY.of(YY)), QY
    }
    const eY = lY.d.mark({
        class: "cm-selectionMatch"
      }),
      DY = lY.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function GY(YY, QY, bY, lY) {
      return (0 == bY || YY(QY.sliceDoc(bY - 1, bY)) != HY.h.Word) && (lY == QY.doc.length || YY(QY.sliceDoc(lY, lY + 1)) != HY.h.Word)
    }
    const AY = lY.p.fromClass(class {
        constructor(YY) {
          this.cl = this.getDeco(YY)
        }
        update(YY) {
          (YY.selectionSet || YY.docChanged || YY.viewportChanged) && (this.cl = this.getDeco(YY.view))
        }
        getDeco(YY) {
          let QY = YY.state.facet(xY),
            {
              state: bY
            } = YY,
            vY = bY.selection;
          if (vY.TZ.length > 1) return lY.d.none;
          let qY, VY = vY.main,
            yY = null;
          if (VY.empty) {
            if (!QY.highlightWordAroundCursor) return lY.d.none;
            let YY = bY.wordAt(VY.head);
            if (!YY) return lY.d.none;
            yY = bY.charCategorizer(VY.head), qY = bY.sliceDoc(YY.from, YY.to)
          } else {
            let YY = VY.to - VY.from;
            if (YY < QY.minSelectionLength || YY > 200) return lY.d.none;
            if (QY.wholeWords) {
              if (qY = bY.sliceDoc(VY.from, VY.to), yY = bY.charCategorizer(VY.head), !GY(yY, bY, VY.from, VY.to) || ! function(YY, QY, bY, lY) {
                  return YY(QY.sliceDoc(bY, bY + 1)) == HY.h.Word && YY(QY.sliceDoc(lY - 1, lY)) == HY.h.Word
                }(yY, bY, VY.from, VY.to)) return lY.d.none
            } else if (qY = bY.sliceDoc(VY.from, VY.to), !qY) return lY.d.none
          }
          let pY = [];
          for (let HY of YY.sHY) {
            let YY = new BY(bY.doc, qY, HY.from, HY.to);
            for (; !YY.next().done;) {
              let {
                from: HY,
                to: vY
              } = YY.value;
              if ((!yY || GY(yY, bY, HY, vY)) && (VY.empty && HY <= VY.from && vY >= VY.to ? pY.push(DY.range(HY, vY)) : (HY >= VY.to || vY <= VY.from) && pY.push(eY.range(HY, vY)), pY.length > QY.maxMatches)) return lY.d.none
            }
          }
          return lY.d.set(pY)
        }
      }, {
        cl: YY => YY.cl
      }),
      LY = lY.i.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const mY = HY.r.define({
      combine: YY => (0, HY.T)(YY, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: YY => new YQ(YY),
        scrollToMatch: YY => lY.i.scrollIntoView(YY)
      })
    });
    class PY {
      constructor(YY) {
        this.search = YY.search, this.caseSensitive = !!YY.caseSensitive, this.literal = !!YY.literal, this.regexp = !!YY.regexp, this.replace = YY.replace || "", this.valid = !!this.search && (!this.regexp || function(YY) {
          try {
            return new RegExp(YY, yY), !0
          } catch (QY) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!YY.wholeWord, this.test = YY.test
      }
      unquote(YY) {
        return this.literal ? YY : YY.replace(/\\([nrt\\])/g, ((YY, QY) => "n" == QY ? "\n" : "r" == QY ? "\r" : "t" == QY ? "\t" : "\\"))
      }
      eq(YY) {
        return this.search == YY.search && this.replace == YY.replace && this.caseSensitive == YY.caseSensitive && this.regexp == YY.regexp && this.wholeWord == YY.wholeWord && this.test == YY.test
      }
      create() {
        return this.regexp ? new gY(this) : new cY(this)
      }
      getCursor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 2 ? arguments[2] : void 0,
          lY = YY.doc ? YY : HY.o.create({
            doc: YY
          });
        return null == bY && (bY = lY.doc.length), this.regexp ? hY(this, lY, QY, bY) : jY(this, lY, QY, bY)
      }
    }
    class rY {
      constructor(YY) {
        this.spec = YY
      }
    }

    function jY(YY, QY, bY, lY) {
      let vY;
      var qY, VY;
      return YY.wholeWord && (qY = QY.doc, VY = QY.charCategorizer(QY.selection.main.head), vY = (YY, QY, bY, lY) => ((lY > YY || lY + bY.length < QY) && (lY = Math.max(0, YY - 2), bY = qY.sliceString(lY, Math.min(qY.length, QY + 2))), (VY(wY(bY, YY - lY)) != HY.h.Word || VY(dY(bY, YY - lY)) != HY.h.Word) && (VY(dY(bY, QY - lY)) != HY.h.Word || VY(wY(bY, QY - lY)) != HY.h.Word))), YY.test && (vY = function(YY, QY, bY) {
        return (lY, HY, vY, qY) => {
          if (bY && !bY(lY, HY, vY, qY)) return !1;
          let BY = lY >= qY && HY <= qY + vY.length ? vY.slice(lY - qY, HY - qY) : QY.doc.sliceString(lY, HY);
          return YY(BY, QY, lY, HY)
        }
      }(YY.test, QY, vY)), new BY(QY.doc, YY.unquoted, bY, lY, YY.caseSensitive ? void 0 : YY => YY.toLowerCase(), vY)
    }
    class cY extends rY {
      constructor(YY) {
        super(YY)
      }
      nextMatch(YY, QY, bY) {
        let lY = jY(this.spec, YY, bY, YY.doc.length).nextOverlapping();
        if (lY.done) {
          let bY = Math.min(YY.doc.length, QY + this.spec.unquoted.length);
          lY = jY(this.spec, YY, 0, bY).nextOverlapping()
        }
        return lY.done || lY.value.from == QY && lY.value.to == bY ? null : lY.value
      }
      prevMatchInRange(YY, QY, bY) {
        for (let lY = bY;;) {
          let bY = Math.max(QY, lY - 1e4 - this.spec.unquoted.length),
            HY = jY(this.spec, YY, bY, lY),
            vY = null;
          for (; !HY.nextOverlapping().done;) vY = HY.value;
          if (vY) return vY;
          if (bY == QY) return null;
          lY -= 1e4
        }
      }
      prevMatch(YY, QY, bY) {
        let lY = this.prevMatchInRange(YY, 0, QY);
        return lY || (lY = this.prevMatchInRange(YY, Math.max(0, bY - this.spec.unquoted.length), YY.doc.length)), !lY || lY.from == QY && lY.to == bY ? null : lY
      }
      getReplacement(YY) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(YY, QY) {
        let bY = jY(this.spec, YY, 0, YY.doc.length),
          lY = [];
        for (; !bY.next().done;) {
          if (lY.length >= QY) return null;
          lY.push(bY.value)
        }
        return lY
      }
      highlight(YY, QY, bY, lY) {
        let HY = jY(this.spec, YY, Math.max(0, QY - this.spec.unquoted.length), Math.min(bY + this.spec.unquoted.length, YY.doc.length));
        for (; !HY.next().done;) lY(HY.value.from, HY.value.to)
      }
    }

    function hY(YY, QY, bY, lY) {
      let vY;
      var qY;
      return YY.wholeWord && (qY = QY.charCategorizer(QY.selection.main.head), vY = (YY, QY, bY) => !bY[0].length || (qY(wY(bY.input, bY.index)) != HY.h.Word || qY(dY(bY.input, bY.index)) != HY.h.Word) && (qY(dY(bY.input, bY.index + bY[0].length)) != HY.h.Word || qY(wY(bY.input, bY.index + bY[0].length)) != HY.h.Word)), YY.test && (vY = function(YY, QY, bY) {
        return (lY, HY, vY) => (!bY || bY(lY, HY, vY)) && YY(vY[0], QY, lY, HY)
      }(YY.test, QY, vY)), new pY(QY.doc, YY.search, {
        ignoreCase: !YY.caseSensitive,
        test: vY
      }, bY, lY)
    }

    function wY(YY, QY) {
      return YY.slice((0, HY.X)(YY, QY, !1), QY)
    }

    function dY(YY, QY) {
      return YY.slice(QY, (0, HY.X)(YY, QY))
    }
    class gY extends rY {
      nextMatch(YY, QY, bY) {
        let lY = hY(this.spec, YY, bY, YY.doc.length).next();
        return lY.done && (lY = hY(this.spec, YY, 0, QY).next()), lY.done ? null : lY.value
      }
      prevMatchInRange(YY, QY, bY) {
        for (let lY = 1;; lY++) {
          let HY = Math.max(QY, bY - 1e4 * lY),
            vY = hY(this.spec, YY, HY, bY),
            qY = null;
          for (; !vY.next().done;) qY = vY.value;
          if (qY && (HY == QY || qY.from > HY + 10)) return qY;
          if (HY == QY) return null
        }
      }
      prevMatch(YY, QY, bY) {
        return this.prevMatchInRange(YY, 0, QY) || this.prevMatchInRange(YY, bY, YY.doc.length)
      }
      getReplacement(YY) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((QY, bY) => {
          if ("&" == bY) return YY.match[0];
          if ("$" == bY) return "$";
          for (let lY = bY.length; lY > 0; lY--) {
            let QY = +bY.slice(0, lY);
            if (QY > 0 && QY < YY.match.length) return YY.match[QY] + bY.slice(lY)
          }
          return QY
        }))
      }
      matchAll(YY, QY) {
        let bY = hY(this.spec, YY, 0, YY.doc.length),
          lY = [];
        for (; !bY.next().done;) {
          if (lY.length >= QY) return null;
          lY.push(bY.value)
        }
        return lY
      }
      highlight(YY, QY, bY, lY) {
        let HY = hY(this.spec, YY, Math.max(0, QY - 250), Math.min(bY + 250, YY.doc.length));
        for (; !HY.next().done;) lY(HY.value.from, HY.value.to)
      }
    }
    const zY = HY.F.define(),
      iY = HY.F.define(),
      uY = HY.G.define({
        create: YY => new OY(XY(YY).create(), null),
        update(YY, QY) {
          for (let bY of QY.effects) bY.is(zY) ? YY = new OY(bY.value.create(), YY.panel) : bY.is(iY) && (YY = new OY(YY.query, bY.value ? aY : null));
          return YY
        },
        provide: YY => lY.eb.from(YY, (YY => YY.panel))
      });
    class OY {
      constructor(YY, QY) {
        this.query = YY, this.panel = QY
      }
    }
    const WY = lY.d.mark({
        class: "cm-searchMatch"
      }),
      tY = lY.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      EY = lY.p.fromClass(class {
        constructor(YY) {
          this.view = YY, this.cl = this.highlight(YY.state.field(uY))
        }
        update(YY) {
          let QY = YY.state.field(uY);
          (QY != YY.startState.field(uY) || YY.docChanged || YY.selectionSet || YY.viewportChanged) && (this.cl = this.highlight(QY))
        }
        highlight(YY) {
          let {
            query: QY,
            panel: bY
          } = YY;
          if (!bY || !QY.spec.valid) return lY.d.none;
          let {
            view: vY
          } = this, qY = new HY.y;
          for (let lY = 0, HY = vY.sHY, BY = HY.length; lY < BY; lY++) {
            let {
              from: YY,
              to: bY
            } = HY[lY];
            for (; lY < BY - 1 && bY > HY[lY + 1].from - 500;) bY = HY[++lY].to;
            QY.highlight(vY.state, YY, bY, ((YY, QY) => {
              let bY = vY.state.selection.TZ.some((bY => bY.from == YY && bY.to == QY));
              qY.add(YY, QY, bY ? tY : WY)
            }))
          }
          return qY.finish()
        }
      }, {
        cl: YY => YY.cl
      });

    function UY(YY) {
      return QY => {
        let bY = QY.state.field(uY, !1);
        return bY && bY.query.spec.valid ? YY(QY, bY) : SY(QY)
      }
    }
    const NY = UY(((YY, QY) => {
        let {
          query: bY
        } = QY, {
          to: lY
        } = YY.state.selection.main, vY = bY.nextMatch(YY.state, lY, lY);
        if (!vY) return !1;
        let qY = HY.k.single(vY.from, vY.to),
          BY = YY.state.facet(mY);
        return YY.dispatch({
          selection: qY,
          effects: [HQ(YY, vY), BY.scrollToMatch(qY.main, YY)],
          userEvent: "select.search"
        }), RY(YY), !0
      })),
      IY = UY(((YY, QY) => {
        let {
          query: bY
        } = QY, {
          state: lY
        } = YY, {
          from: vY
        } = lY.selection.main, qY = bY.prevMatch(lY, vY, vY);
        if (!qY) return !1;
        let BY = HY.k.single(qY.from, qY.to),
          VY = YY.state.facet(mY);
        return YY.dispatch({
          selection: BY,
          effects: [HQ(YY, qY), VY.scrollToMatch(BY.main, YY)],
          userEvent: "select.search"
        }), RY(YY), !0
      })),
      sY = UY(((YY, QY) => {
        let {
          query: bY
        } = QY, lY = bY.matchAll(YY.state, 1e3);
        return !(!lY || !lY.length) && (YY.dispatch({
          selection: HY.k.create(lY.map((YY => HY.k.range(YY.from, YY.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      nY = UY(((YY, QY) => {
        let {
          query: bY
        } = QY, {
          state: vY
        } = YY, {
          from: qY,
          to: BY
        } = vY.selection.main;
        if (vY.readOnly) return !1;
        let VY = bY.nextMatch(vY, qY, qY);
        if (!VY) return !1;
        let yY, pY, ZY = VY,
          fY = [],
          CY = [];
        ZY.from == qY && ZY.to == BY && (pY = vY.toText(bY.getReplacement(ZY)), fY.push({
          from: ZY.from,
          to: ZY.to,
          insert: pY
        }), ZY = bY.nextMatch(vY, ZY.from, ZY.to), CY.push(lY.i.announce.of(vY.phrase("replaced match on line $", vY.doc.lineAt(qY).number) + ".")));
        let oY = YY.state.changes(fY);
        return ZY && (yY = HY.k.single(ZY.from, ZY.to).map(oY), CY.push(HQ(YY, ZY)), CY.push(vY.facet(mY).scrollToMatch(yY.main, YY))), YY.dispatch({
          changes: oY,
          selection: yY,
          effects: CY,
          userEvent: "input.replace"
        }), !0
      })),
      MY = UY(((YY, QY) => {
        let {
          query: bY
        } = QY;
        if (YY.state.readOnly) return !1;
        let HY = bY.matchAll(YY.state, 1e9).map((YY => {
          let {
            from: QY,
            to: lY
          } = YY;
          return {
            from: QY,
            to: lY,
            insert: bY.getReplacement(YY)
          }
        }));
        if (!HY.length) return !1;
        let vY = YY.state.phrase("replaced $ matches", HY.length) + ".";
        return YY.dispatch({
          changes: HY,
          effects: lY.i.announce.of(vY),
          userEvent: "input.replace.all"
        }), !0
      }));

    function aY(YY) {
      return YY.state.facet(mY).createPanel(YY)
    }

    function XY(YY, QY) {
      var bY, lY, HY, vY, qY;
      let BY = YY.selection.main,
        VY = BY.empty || BY.to > BY.from + 100 ? "" : YY.sliceDoc(BY.from, BY.to);
      if (QY && !VY) return QY;
      let yY = YY.facet(mY);
      return new PY({
        search: (null !== (bY = null === QY || void 0 === QY ? void 0 : QY.literal) && void 0 !== bY ? bY : yY.literal) ? VY : VY.replace(/\n/g, "\\n"),
        caseSensitive: null !== (lY = null === QY || void 0 === QY ? void 0 : QY.caseSensitive) && void 0 !== lY ? lY : yY.caseSensitive,
        literal: null !== (HY = null === QY || void 0 === QY ? void 0 : QY.literal) && void 0 !== HY ? HY : yY.literal,
        regexp: null !== (vY = null === QY || void 0 === QY ? void 0 : QY.regexp) && void 0 !== vY ? vY : yY.regexp,
        wholeWord: null !== (qY = null === QY || void 0 === QY ? void 0 : QY.wholeWord) && void 0 !== qY ? qY : yY.wholeWord
      })
    }

    function TY(YY) {
      let QY = (0, lY.A)(YY, aY);
      return QY && QY.dom.querySelector("[main-field]")
    }

    function RY(YY) {
      let QY = TY(YY);
      QY && QY == YY.root.activeElement && QY.select()
    }
    const SY = YY => {
        let QY = YY.state.field(uY, !1);
        if (QY && QY.panel) {
          let bY = TY(YY);
          if (bY && bY != YY.root.activeElement) {
            let lY = XY(YY.state, QY.query.spec);
            lY.valid && YY.dispatch({
              effects: zY.of(lY)
            }), bY.focus(), bY.select()
          }
        } else YY.dispatch({
          effects: [iY.of(!0), QY ? zY.of(XY(YY.state, QY.query.spec)) : HY.F.appendConfig.of(qQ)]
        });
        return !0
      },
      JY = YY => {
        let QY = YY.state.field(uY, !1);
        if (!QY || !QY.panel) return !1;
        let bY = (0, lY.A)(YY, aY);
        return bY && bY.dom.contains(YY.root.activeElement) && YY.focus(), YY.dispatch({
          effects: iY.of(!1)
        }), !0
      },
      kY = [{
        key: "Mod-f",
        run: SY,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: NY,
        shift: IY,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: NY,
        shift: IY,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: JY,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY, lY = QY.selection;
          if (lY.TZ.length > 1 || lY.main.empty) return !1;
          let {
            from: vY,
            to: qY
          } = lY.main, VY = [], yY = 0;
          for (let pY = new BY(QY.doc, QY.sliceDoc(vY, qY)); !pY.next().done;) {
            if (VY.length > 1e3) return !1;
            pY.value.from == vY && (yY = VY.length), VY.push(HY.k.range(pY.value.from, pY.value.to))
          }
          return bY(QY.update({
            selection: HY.k.create(VY, yY),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: YY => {
          let {
            state: QY
          } = YY, bY = String(QY.doc.lineAt(YY.state.selection.main.head).number), {
            close: vY,
            result: qY
          } = (0, lY.cb)(YY, {
            label: QY.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: bY
            },
            focus: !0,
            submitLabel: QY.phrase("go")
          });
          return qY.then((bY => {
            let qY = bY && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(bY.elements.line.value);
            if (!qY) return void YY.dispatch({
              effects: vY
            });
            let BY = QY.doc.lineAt(QY.selection.main.head),
              [, VY, yY, pY, ZY] = qY,
              fY = pY ? +pY.slice(1) : 0,
              CY = yY ? +yY : BY.number;
            if (yY && ZY) {
              let YY = CY / 100;
              VY && (YY = YY * ("-" == VY ? -1 : 1) + BY.number / QY.doc.lines), CY = Math.round(QY.doc.lines * YY)
            } else yY && VY && (CY = CY * ("-" == VY ? -1 : 1) + BY.number);
            let oY = QY.doc.line(Math.max(1, Math.min(QY.doc.lines, CY))),
              FY = HY.k.cursor(oY.from + Math.max(0, Math.min(fY, oY.length)));
            YY.dispatch({
              effects: [vY, lY.i.scrollIntoView(FY.from, {
                y: "center"
              })],
              selection: FY
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY, {
            TZ: vY
          } = QY.selection;
          if (vY.some((YY => YY.from === YY.to))) return (YY => {
            let {
              state: QY,
              dispatch: bY
            } = YY, {
              selection: lY
            } = QY, vY = HY.k.create(lY.TZ.map((YY => QY.wordAt(YY.head) || HY.k.cursor(YY.head))), lY.mainIndex);
            return !vY.eq(lY) && (bY(QY.update({
              selection: vY
            })), !0)
          })({
            state: QY,
            dispatch: bY
          });
          let qY = QY.sliceDoc(vY[0].from, vY[0].to);
          if (QY.selection.TZ.some((YY => QY.sliceDoc(YY.from, YY.to) != qY))) return !1;
          let VY = function(YY, QY) {
            let {
              main: bY,
              TZ: lY
            } = YY.selection, HY = YY.wordAt(bY.head), vY = HY && HY.from == bY.from && HY.to == bY.to;
            for (let qY = !1, VY = new BY(YY.doc, QY, lY[lY.length - 1].to);;) {
              if (VY.next(), !VY.done) {
                if (qY && lY.some((YY => YY.from == VY.value.from))) continue;
                if (vY) {
                  let QY = YY.wordAt(VY.value.from);
                  if (!QY || QY.from != VY.value.from || QY.to != VY.value.to) continue
                }
                return VY.value
              }
              if (qY) return null;
              VY = new BY(YY.doc, QY, 0, Math.max(0, lY[lY.length - 1].from - 1)), qY = !0
            }
          }(QY, qY);
          return !!VY && (bY(QY.update({
            selection: QY.selection.addRange(HY.k.range(VY.from, VY.to), !1),
            effects: lY.i.scrollIntoView(VY.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class YQ {
      constructor(YY) {
        this.view = YY;
        let QY = this.query = YY.state.field(uY).query.spec;

        function bY(YY, QY, bY) {
          return (0, vY.b)("button", {
            class: "cm-button",
            name: YY,
            onclick: QY,
            type: "button"
          }, bY)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, vY.b)("input", {
          value: QY.search,
          placeholder: QQ(YY, "Find"),
          "aria-label": QQ(YY, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, vY.b)("input", {
          value: QY.replace,
          placeholder: QQ(YY, "Replace"),
          "aria-label": QQ(YY, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, vY.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: QY.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, vY.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: QY.regexp,
          onchange: this.commit
        }), this.wordField = (0, vY.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: QY.wholeWord,
          onchange: this.commit
        }), this.dom = (0, vY.b)("div", {
          onkeydown: YY => this.keydown(YY),
          class: "cm-search"
        }, [this.searchField, bY("next", (() => NY(YY)), [QQ(YY, "next")]), bY("prev", (() => IY(YY)), [QQ(YY, "previous")]), bY("select", (() => sY(YY)), [QQ(YY, "all")]), (0, vY.b)("label", null, [this.caseField, QQ(YY, "match case")]), (0, vY.b)("label", null, [this.reField, QQ(YY, "regexp")]), (0, vY.b)("label", null, [this.wordField, QQ(YY, "by word")]), ...YY.state.readOnly ? [] : [(0, vY.b)("br"), this.replaceField, bY("replace", (() => nY(YY)), [QQ(YY, "replace")]), bY("replaceAll", (() => MY(YY)), [QQ(YY, "replace all")])], (0, vY.b)("button", {
          name: "close",
          onclick: () => JY(YY),
          "aria-label": QQ(YY, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let YY = new PY({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        YY.eq(this.query) || (this.query = YY, this.view.dispatch({
          effects: zY.of(YY)
        }))
      }
      keydown(YY) {
        (0, lY.bb)(this.view, YY, "search-panel") ? YY.preventDefault(): 13 == YY.keyCode && YY.target == this.searchField ? (YY.preventDefault(), (YY.shiftKey ? IY : NY)(this.view)) : 13 == YY.keyCode && YY.target == this.replaceField && (YY.preventDefault(), nY(this.view))
      }
      update(YY) {
        for (let QY of YY.transactions)
          for (let YY of QY.effects) YY.is(zY) && !YY.value.eq(this.query) && this.setQuery(YY.value)
      }
      setQuery(YY) {
        this.query = YY, this.searchField.value = YY.search, this.replaceField.value = YY.replace, this.caseField.checked = YY.caseSensitive, this.reField.checked = YY.regexp, this.wordField.checked = YY.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(mY).top
      }
    }

    function QQ(YY, QY) {
      return YY.state.phrase(QY)
    }
    const bQ = 30,
      lQ = /[\s\.,:;?!]/;

    function HQ(YY, QY) {
      let {
        from: bY,
        to: HY
      } = QY, vY = YY.state.doc.lineAt(bY), qY = YY.state.doc.lineAt(HY).to, BY = Math.max(vY.from, bY - bQ), VY = Math.min(qY, HY + bQ), yY = YY.state.sliceDoc(BY, VY);
      if (BY != vY.from)
        for (let lY = 0; lY < bQ; lY++)
          if (!lQ.test(yY[lY + 1]) && lQ.test(yY[lY])) {
            yY = yY.slice(lY);
            break
          } if (VY != qY)
        for (let lY = yY.length - 1; lY > yY.length - bQ; lY--)
          if (!lQ.test(yY[lY - 1]) && lQ.test(yY[lY])) {
            yY = yY.slice(0, lY);
            break
          } return lY.i.announce.of(`${YY.state.phrase("current match")}. ${yY} ${YY.state.phrase("on line")} ${vY.number}.`)
    }
    const vQ = lY.i.baseTheme({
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
      qQ = [uY, HY.v.low(EY), vQ]
  },
  54805: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => gY,
      f: () => yQ,
      i: () => rH,
      l: () => vq,
      p: () => RQ,
      r: () => wY,
      t: () => hv,
      v: () => RH,
      y: () => vv,
      A: () => Rv,
      D: () => av,
      F: () => pq,
      L: () => Kv,
      H: () => wq,
      M: () => Cv,
      N: () => Mv,
      Q: () => iH,
      T: () => rq,
      X: () => MQ,
      Y: () => Av,
      _: () => rv,
      bb: () => WH,
      cb: () => Qq,
      eb: () => Yq,
      fb: () => Ev
    });
    for (var lY = bY(54799), HY = bY(54812), vY = {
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
      }, qY = {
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
      }, BY = "undefined" != typeof navigator && /Mac/.test(navigator.platform), VY = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), yY = 0; yY < 10; yY++) vY[48 + yY] = vY[96 + yY] = String(yY);
    for (yY = 1; yY <= 24; yY++) vY[yY + 111] = "F" + yY;
    for (yY = 65; yY <= 90; yY++) vY[yY] = String.fromCharCode(yY + 32), qY[yY] = String.fromCharCode(yY);
    for (var pY in vY) qY.hasOwnProperty(pY) || (qY[pY] = vY[pY]);
    var ZY = bY(54817);
    let fY = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      CY = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const oY = /Edge\/(\d+)/.exec(fY.userAgent),
      FY = /MSIE \d/.test(fY.userAgent),
      xY = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(fY.userAgent),
      KY = !!(FY || xY || oY),
      eY = !KY && /gecko\/(\d+)/i.test(fY.userAgent),
      DY = !KY && /Chrome\/(\d+)/.exec(fY.userAgent),
      GY = "webkitFontSmoothing" in CY.documentElement.style,
      AY = !KY && /Apple Computer/.test(fY.vendor),
      LY = AY && (/Mobile\/\w+/.test(fY.userAgent) || fY.maxTouchPoints > 2);
    var mY = {
      mac: LY || /Mac/.test(fY.platform),
      windows: /Win/.test(fY.platform),
      linux: /Linux|X11/.test(fY.platform),
      ie: KY,
      ie_version: FY ? CY.documentMode || 6 : xY ? +xY[1] : oY ? +oY[1] : 0,
      gecko: eY,
      gecko_version: eY ? +(/Firefox\/(\d+)/.exec(fY.userAgent) || [0, 0])[1] : 0,
      chrome: !!DY,
      chrome_version: DY ? +DY[1] : 0,
      ios: LY,
      android: /Android\b/.test(fY.userAgent),
      webkit: GY,
      webkit_version: GY ? +(/\bAppleWebKit\/(\d+)/.exec(fY.userAgent) || [0, 0])[1] : 0,
      safari: AY,
      safari_version: AY ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(fY.userAgent) || [0, 0])[1] : 0,
      tabSize: null != CY.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function PY(YY, QY) {
      for (let bY in YY) "class" == bY && QY.class ? QY.class += " " + YY.class : "style" == bY && QY.style ? QY.style += ";" + YY.style : QY[bY] = YY[bY];
      return QY
    }
    const rY = Object.create(null);

    function jY(YY, QY, bY) {
      if (YY == QY) return !0;
      YY || (YY = rY), QY || (QY = rY);
      let lY = Object.keys(YY),
        HY = Object.keys(QY);
      if (lY.length - (bY && lY.indexOf(bY) > -1 ? 1 : 0) != HY.length - (bY && HY.indexOf(bY) > -1 ? 1 : 0)) return !1;
      for (let vY of lY)
        if (vY != bY && (-1 == HY.indexOf(vY) || YY[vY] !== QY[vY])) return !1;
      return !0
    }

    function cY(YY, QY, bY) {
      let lY = !1;
      if (QY)
        for (let HY in QY) bY && HY in bY || (lY = !0, "style" == HY ? YY.style.cssText = "" : YY.removeAttribute(HY));
      if (bY)
        for (let HY in bY) QY && QY[HY] == bY[HY] || (lY = !0, "style" == HY ? YY.style.cssText = bY[HY] : YY.setAttribute(HY, bY[HY]));
      return lY
    }

    function hY(YY) {
      let QY = Object.create(null);
      for (let bY = 0; bY < YY.attributes.length; bY++) {
        let lY = YY.attributes[bY];
        QY[lY.name] = lY.value
      }
      return QY
    }
    class wY {
      eq(YY) {
        return !1
      }
      updateDOM(YY, QY, bY) {
        return !1
      }
      compare(YY) {
        return this == YY || this.constructor == YY.constructor && this.eq(YY)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(YY) {
        return !0
      }
      coordsAt(YY, QY, bY) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(YY) {}
    }
    var dY = function(YY) {
      return YY[YY.Text = 0] = "Text", YY[YY.WidgetBefore = 1] = "WidgetBefore", YY[YY.WidgetAfter = 2] = "WidgetAfter", YY[YY.WidgetRange = 3] = "WidgetRange", YY
    }(dY || (dY = {}));
    class gY extends lY.B {
      constructor(YY, QY, bY, lY) {
        super(), this.startSide = YY, this.endSide = QY, this.widget = bY, this.spec = lY
      }
      get heightRelevant() {
        return !1
      }
      static mark(YY) {
        return new zY(YY)
      }
      static widget(YY) {
        let QY = Math.max(-1e4, Math.min(1e4, YY.side || 0)),
          bY = !!YY.block;
        return QY += bY && !YY.inlineOrder ? QY > 0 ? 3e8 : -4e8 : QY > 0 ? 1e8 : -1e8, new uY(YY, QY, QY, bY, YY.widget || null, !1)
      }
      static replace(YY) {
        let QY, bY, lY = !!YY.block;
        if (YY.isBlockGap) QY = -5e8, bY = 4e8;
        else {
          let {
            start: HY,
            end: vY
          } = OY(YY, lY);
          QY = (HY ? lY ? -3e8 : -1 : 5e8) - 1, bY = 1 + (vY ? lY ? 2e8 : 1 : -6e8)
        }
        return new uY(YY, QY, bY, lY, YY.widget || null, !0)
      }
      static line(YY) {
        return new iY(YY)
      }
      static set(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return lY.z.of(YY, QY)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    gY.none = lY.z.empty;
    class zY extends gY {
      constructor(YY) {
        let {
          start: QY,
          end: bY
        } = OY(YY);
        super(QY ? -1 : 5e8, bY ? 1 : -6e8, null, YY), this.tagName = YY.tagName || "span", this.attrs = YY.class && YY.attributes ? PY(YY.attributes, {
          class: YY.class
        }) : YY.class ? {
          class: YY.class
        } : YY.attributes || rY
      }
      eq(YY) {
        return this == YY || YY instanceof zY && this.tagName == YY.tagName && jY(this.attrs, YY.attrs)
      }
      range(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY;
        if (YY >= QY) throw new RangeError("Mark decorations may not be empty");
        return super.range(YY, QY)
      }
    }
    zY.prototype.point = !1;
    class iY extends gY {
      constructor(YY) {
        super(-2e8, -2e8, null, YY)
      }
      eq(YY) {
        return YY instanceof iY && this.spec.class == YY.spec.class && jY(this.spec.attributes, YY.spec.attributes)
      }
      range(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY;
        if (QY != YY) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(YY, QY)
      }
    }
    iY.prototype.mapMode = lY.t.TrackBefore, iY.prototype.point = !0;
    class uY extends gY {
      constructor(YY, QY, bY, HY, vY, qY) {
        super(QY, bY, vY, YY), this.block = HY, this.isReplace = qY, this.mapMode = HY ? QY <= 0 ? lY.t.TrackBefore : lY.t.TrackAfter : lY.t.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? dY.WidgetRange : this.startSide <= 0 ? dY.WidgetBefore : dY.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(YY) {
        return YY instanceof uY && (QY = this.widget, bY = YY.widget, QY == bY || !!(QY && bY && QY.compare(bY))) && this.block == YY.block && this.startSide == YY.startSide && this.endSide == YY.endSide;
        var QY, bY
      }
      range(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY;
        if (this.isReplace && (YY > QY || YY == QY && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && QY != YY) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(YY, QY)
      }
    }

    function OY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: bY,
          inclusiveEnd: lY
        } = YY;
      return null == bY && (bY = YY.inclusive), null == lY && (lY = YY.inclusive), {
        start: null !== bY && void 0 !== bY ? bY : QY,
        end: null !== lY && void 0 !== lY ? lY : QY
      }
    }

    function WY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        HY = bY.length - 1;
      HY >= 0 && bY[HY] + lY >= YY ? bY[HY] = Math.max(bY[HY], QY) : bY.push(YY, QY)
    }
    uY.prototype.point = !0;
    class tY extends lY.B {
      constructor(YY, QY) {
        super(), this.tagName = YY, this.attributes = QY
      }
      eq(YY) {
        return YY == this || YY instanceof tY && this.tagName == YY.tagName && jY(this.attributes, YY.attributes)
      }
      static create(YY) {
        return new tY(YY.tagName, YY.attributes || rY)
      }
      static set(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return lY.z.of(YY, QY)
      }
    }

    function EY(YY) {
      let QY;
      return QY = 11 == YY.nodeType ? YY.getSelection ? YY : YY.ownerDocument : YY, QY.getSelection()
    }

    function UY(YY, QY) {
      return !!QY && (YY == QY || YY.contains(1 != QY.nodeType ? QY.parentNode : QY))
    }

    function NY(YY, QY) {
      if (!QY.anchorNode) return !1;
      try {
        return UY(YY, QY.anchorNode)
      } catch (bY) {
        return !1
      }
    }

    function IY(YY) {
      return 3 == YY.nodeType ? lQ(YY, 0, YY.nodeValue.length).getClientRects() : 1 == YY.nodeType ? YY.getClientRects() : []
    }

    function sY(YY, QY, bY, lY) {
      return !!bY && (aY(YY, QY, bY, lY, -1) || aY(YY, QY, bY, lY, 1))
    }

    function nY(YY) {
      for (var QY = 0;; QY++)
        if (!(YY = YY.previousSibling)) return QY
    }

    function MY(YY) {
      return 1 == YY.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(YY.nodeName)
    }

    function aY(YY, QY, bY, lY, HY) {
      for (;;) {
        if (YY == bY && QY == lY) return !0;
        if (QY == (HY < 0 ? 0 : XY(YY))) {
          if ("DIV" == YY.nodeName) return !1;
          let bY = YY.parentNode;
          if (!bY || 1 != bY.nodeType) return !1;
          QY = nY(YY) + (HY < 0 ? 0 : 1), YY = bY
        } else {
          if (1 != YY.nodeType) return !1;
          if (1 == (YY = YY.childNodes[QY + (HY < 0 ? -1 : 0)]).nodeType && "false" == YY.contentEditable) return !1;
          QY = HY < 0 ? XY(YY) : 0
        }
      }
    }

    function XY(YY) {
      return 3 == YY.nodeType ? YY.nodeValue.length : YY.childNodes.length
    }

    function TY(YY, QY) {
      let bY = QY ? YY.left : YY.right;
      return {
        left: bY,
        right: bY,
        top: YY.top,
        bottom: YY.bottom
      }
    }

    function RY(YY) {
      let QY = YY.visualViewport;
      return QY ? {
        left: 0,
        right: QY.width,
        top: 0,
        bottom: QY.height
      } : {
        left: 0,
        right: YY.innerWidth,
        top: 0,
        bottom: YY.innerHeight
      }
    }

    function SY(YY, QY) {
      let bY = QY.width / YY.offsetWidth,
        lY = QY.height / YY.offsetHeight;
      return (bY > .995 && bY < 1.005 || !isFinite(bY) || Math.abs(QY.width - YY.offsetWidth) < 1) && (bY = 1), (lY > .995 && lY < 1.005 || !isFinite(lY) || Math.abs(QY.height - YY.offsetHeight) < 1) && (lY = 1), {
        scaleX: bY,
        scaleY: lY
      }
    }

    function JY(YY) {
      let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        bY = YY.ownerDocument,
        lY = null,
        HY = null;
      for (let vY = YY.parentNode; vY && (vY != bY.body && (QY && !lY || !HY));)
        if (1 == vY.nodeType) !HY && vY.scrollHeight > vY.clientHeight && (HY = vY), QY && !lY && vY.scrollWidth > vY.clientWidth && (lY = vY), vY = vY.assignedSlot || vY.parentNode;
        else {
          if (11 != vY.nodeType) break;
          vY = vY.host
        } return {
        x: lY,
        y: HY
      }
    }
    tY.prototype.startSide = tY.prototype.endSide = -1;
    class kY {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(YY) {
        return this.anchorNode == YY.anchorNode && this.anchorOffset == YY.anchorOffset && this.focusNode == YY.focusNode && this.focusOffset == YY.focusOffset
      }
      setRange(YY) {
        let {
          anchorNode: QY,
          focusNode: bY
        } = YY;
        this.set(QY, Math.min(YY.anchorOffset, QY ? XY(QY) : 0), bY, Math.min(YY.focusOffset, bY ? XY(bY) : 0))
      }
      set(YY, QY, bY, lY) {
        this.anchorNode = YY, this.anchorOffset = QY, this.focusNode = bY, this.focusOffset = lY
      }
    }
    let YQ, QQ = null;

    function bQ(YY) {
      if (YY.setActive) return YY.setActive();
      if (QQ) return YY.focus(QQ);
      let QY = [];
      for (let bY = YY; bY && (QY.push(bY, bY.scrollTop, bY.scrollLeft), bY != bY.ownerDocument); bY = bY.parentNode);
      if (YY.focus(null == QQ ? {
          get preventScroll() {
            return QQ = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !QQ) {
        QQ = !1;
        for (let YY = 0; YY < QY.length;) {
          let bY = QY[YY++],
            lY = QY[YY++],
            HY = QY[YY++];
          bY.scrollTop != lY && (bY.scrollTop = lY), bY.scrollLeft != HY && (bY.scrollLeft = HY)
        }
      }
    }

    function lQ(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QY,
        lY = YQ || (YQ = document.createRange());
      return lY.setEnd(YY, bY), lY.setStart(YY, QY), lY
    }

    function HQ(YY, QY, bY, lY) {
      let HY = {
        key: QY,
        code: QY,
        keyCode: bY,
        which: bY,
        cancelable: !0
      };
      lY && ({
        altKey: HY.altKey,
        ctrlKey: HY.ctrlKey,
        shiftKey: HY.shiftKey,
        metaKey: HY.metaKey
      } = lY);
      let vY = new KeyboardEvent("keydown", HY);
      vY.synthetic = !0, YY.dispatchEvent(vY);
      let qY = new KeyboardEvent("keyup", HY);
      return qY.synthetic = !0, YY.dispatchEvent(qY), vY.defaultPrevented || qY.defaultPrevented
    }

    function vQ(YY) {
      return YY instanceof Window ? YY.pageYOffset > Math.max(0, YY.document.documentElement.scrollHeight - YY.innerHeight - 4) : YY.scrollTop > Math.max(1, YY.scrollHeight - YY.clientHeight - 4)
    }

    function qQ(YY, QY) {
      for (let bY = YY, lY = QY;;) {
        if (3 == bY.nodeType && lY > 0) return {
          node: bY,
          offset: lY
        };
        if (1 == bY.nodeType && lY > 0) {
          if ("false" == bY.contentEditable) return null;
          bY = bY.childNodes[lY - 1], lY = XY(bY)
        } else {
          if (!bY.parentNode || MY(bY)) return null;
          lY = nY(bY), bY = bY.parentNode
        }
      }
    }

    function BQ(YY, QY) {
      for (let bY = YY, lY = QY;;) {
        if (3 == bY.nodeType && lY < bY.nodeValue.length) return {
          node: bY,
          offset: lY
        };
        if (1 == bY.nodeType && lY < bY.childNodes.length) {
          if ("false" == bY.contentEditable) return null;
          bY = bY.childNodes[lY], lY = 0
        } else {
          if (!bY.parentNode || MY(bY)) return null;
          lY = nY(bY) + 1, bY = bY.parentNode
        }
      }
    }
    mY.safari && mY.safari_version >= 26 && (QQ = !1);
    class VQ {
      constructor(YY, QY) {
        let bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = YY, this.offset = QY, this.precise = bY
      }
      static before(YY, QY) {
        return new VQ(YY.parentNode, nY(YY), QY)
      }
      static after(YY, QY) {
        return new VQ(YY.parentNode, nY(YY) + 1, QY)
      }
    }
    var yQ = function(YY) {
      return YY[YY.LTR = 0] = "LTR", YY[YY.RTL = 1] = "RTL", YY
    }(yQ || (yQ = {}));
    const pQ = yQ.LTR,
      ZQ = yQ.RTL;

    function fQ(YY) {
      let QY = [];
      for (let bY = 0; bY < YY.length; bY++) QY.push(1 << +YY[bY]);
      return QY
    }
    const CQ = fQ("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      oQ = fQ("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      FQ = Object.create(null),
      xQ = [];
    for (let dq of ["()", "[]", "{}"]) {
      let YY = dq.charCodeAt(0),
        QY = dq.charCodeAt(1);
      FQ[YY] = QY, FQ[QY] = -YY
    }

    function KQ(YY) {
      return YY <= 247 ? CQ[YY] : 1424 <= YY && YY <= 1524 ? 2 : 1536 <= YY && YY <= 1785 ? oQ[YY - 1536] : 1774 <= YY && YY <= 2220 ? 4 : 8192 <= YY && YY <= 8204 ? 256 : 64336 <= YY && YY <= 65023 ? 4 : 1
    }
    const eQ = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class DQ {
      get dir() {
        return this.level % 2 ? ZQ : pQ
      }
      constructor(YY, QY, bY) {
        this.from = YY, this.to = QY, this.level = bY
      }
      side(YY, QY) {
        return this.dir == QY == YY ? this.to : this.from
      }
      forward(YY, QY) {
        return YY == (this.dir == QY)
      }
      static find(YY, QY, bY, lY) {
        let HY = -1;
        for (let vY = 0; vY < YY.length; vY++) {
          let qY = YY[vY];
          if (qY.from <= QY && qY.to >= QY) {
            if (qY.level == bY) return vY;
            (HY < 0 || (0 != lY ? lY < 0 ? qY.from < QY : qY.to > QY : YY[HY].level > qY.level)) && (HY = vY)
          }
        }
        if (HY < 0) throw new RangeError("Index out of range");
        return HY
      }
    }

    function GQ(YY, QY) {
      if (YY.length != QY.length) return !1;
      for (let bY = 0; bY < YY.length; bY++) {
        let lY = YY[bY],
          HY = QY[bY];
        if (lY.from != HY.from || lY.to != HY.to || lY.direction != HY.direction || !GQ(lY.inner, HY.inner)) return !1
      }
      return !0
    }
    const AQ = [];

    function LQ(YY, QY, bY, lY, HY, vY, qY) {
      let BY = lY % 2 ? 2 : 1;
      if (lY % 2 == HY % 2)
        for (let VY = QY, yY = 0; VY < bY;) {
          let QY = !0,
            pY = !1;
          if (yY == vY.length || VY < vY[yY].from) {
            let YY = AQ[VY];
            YY != BY && (QY = !1, pY = 16 == YY)
          }
          let ZY = QY || 1 != BY ? null : [],
            fY = QY ? lY : lY + 1,
            CY = VY;
          YY: for (;;)
            if (yY < vY.length && CY == vY[yY].from) {
              if (pY) break YY;
              let oY = vY[yY];
              if (!QY)
                for (let YY = oY.to, QY = yY + 1;;) {
                  if (YY == bY) break YY;
                  if (!(QY < vY.length && vY[QY].from == YY)) {
                    if (AQ[YY] == BY) break YY;
                    break
                  }
                  YY = vY[QY++].to
                }
              if (yY++, ZY) ZY.push(oY);
              else {
                oY.from > VY && qY.push(new DQ(VY, oY.from, fY)), mQ(YY, oY.direction == pQ != !(fY % 2) ? lY + 1 : lY, HY, oY.inner, oY.from, oY.to, qY), VY = oY.to
              }
              CY = oY.to
            } else {
              if (CY == bY || (QY ? AQ[CY] != BY : AQ[CY] == BY)) break;
              CY++
            } ZY ? LQ(YY, VY, CY, lY + 1, HY, ZY, qY) : VY < CY && qY.push(new DQ(VY, CY, fY)), VY = CY
        } else
          for (let VY = bY, yY = vY.length; VY > QY;) {
            let bY = !0,
              pY = !1;
            if (!yY || VY > vY[yY - 1].to) {
              let YY = AQ[VY - 1];
              YY != BY && (bY = !1, pY = 16 == YY)
            }
            let ZY = bY || 1 != BY ? null : [],
              fY = bY ? lY : lY + 1,
              CY = VY;
            YY: for (;;)
              if (yY && CY == vY[yY - 1].to) {
                if (pY) break YY;
                let oY = vY[--yY];
                if (!bY)
                  for (let YY = oY.from, bY = yY;;) {
                    if (YY == QY) break YY;
                    if (!bY || vY[bY - 1].to != YY) {
                      if (AQ[YY - 1] == BY) break YY;
                      break
                    }
                    YY = vY[--bY].from
                  }
                if (ZY) ZY.push(oY);
                else {
                  oY.to < VY && qY.push(new DQ(oY.to, VY, fY)), mQ(YY, oY.direction == pQ != !(fY % 2) ? lY + 1 : lY, HY, oY.inner, oY.from, oY.to, qY), VY = oY.from
                }
                CY = oY.from
              } else {
                if (CY == QY || (bY ? AQ[CY - 1] != BY : AQ[CY - 1] == BY)) break;
                CY--
              } ZY ? LQ(YY, CY, VY, lY + 1, HY, ZY, qY) : CY < VY && qY.push(new DQ(CY, VY, fY)), VY = CY
          }
    }

    function mQ(YY, QY, bY, lY, HY, vY, qY) {
      let BY = QY % 2 ? 2 : 1;
      ! function(YY, QY, bY, lY, HY) {
        for (let vY = 0; vY <= lY.length; vY++) {
          let qY = vY ? lY[vY - 1].to : QY,
            BY = vY < lY.length ? lY[vY].from : bY,
            VY = vY ? 256 : HY;
          for (let QY = qY, bY = VY, lY = VY; QY < BY; QY++) {
            let HY = KQ(YY.charCodeAt(QY));
            512 == HY ? HY = bY : 8 == HY && 4 == lY && (HY = 16), AQ[QY] = 4 == HY ? 2 : HY, 7 & HY && (lY = HY), bY = HY
          }
          for (let YY = qY, QY = VY, lY = VY; YY < BY; YY++) {
            let HY = AQ[YY];
            if (128 == HY) YY < BY - 1 && QY == AQ[YY + 1] && 24 & QY ? HY = AQ[YY] = QY : AQ[YY] = 256;
            else if (64 == HY) {
              let HY = YY + 1;
              for (; HY < BY && 64 == AQ[HY];) HY++;
              let vY = YY && 8 == QY || HY < bY && 8 == AQ[HY] ? 1 == lY ? 1 : 8 : 256;
              for (let QY = YY; QY < HY; QY++) AQ[QY] = vY;
              YY = HY - 1
            } else 8 == HY && 1 == lY && (AQ[YY] = 1);
            QY = HY, 7 & HY && (lY = HY)
          }
        }
      }(YY, HY, vY, lY, BY),
      function(YY, QY, bY, lY, HY) {
        let vY = 1 == HY ? 2 : 1;
        for (let qY = 0, BY = 0, VY = 0; qY <= lY.length; qY++) {
          let yY = qY ? lY[qY - 1].to : QY,
            pY = qY < lY.length ? lY[qY].from : bY;
          for (let QY, bY, lY, qY = yY; qY < pY; qY++)
            if (bY = FQ[QY = YY.charCodeAt(qY)])
              if (bY < 0) {
                for (let YY = BY - 3; YY >= 0; YY -= 3)
                  if (xQ[YY + 1] == -bY) {
                    let QY = xQ[YY + 2],
                      bY = 2 & QY ? HY : 4 & QY ? 1 & QY ? vY : HY : 0;
                    bY && (AQ[qY] = AQ[xQ[YY]] = bY), BY = YY;
                    break
                  }
              } else {
                if (189 == xQ.length) break;
                xQ[BY++] = qY, xQ[BY++] = QY, xQ[BY++] = VY
              }
          else if (2 == (lY = AQ[qY]) || 1 == lY) {
            let YY = lY == HY;
            VY = YY ? 0 : 1;
            for (let QY = BY - 3; QY >= 0; QY -= 3) {
              let bY = xQ[QY + 2];
              if (2 & bY) break;
              if (YY) xQ[QY + 2] |= 2;
              else {
                if (4 & bY) break;
                xQ[QY + 2] |= 4
              }
            }
          }
        }
      }(YY, HY, vY, lY, BY),
      function(YY, QY, bY, lY) {
        for (let HY = 0, vY = lY; HY <= bY.length; HY++) {
          let qY = HY ? bY[HY - 1].to : YY,
            BY = HY < bY.length ? bY[HY].from : QY;
          for (let VY = qY; VY < BY;) {
            let qY = AQ[VY];
            if (256 == qY) {
              let qY = VY + 1;
              for (;;)
                if (qY == BY) {
                  if (HY == bY.length) break;
                  qY = bY[HY++].to, BY = HY < bY.length ? bY[HY].from : QY
                } else {
                  if (256 != AQ[qY]) break;
                  qY++
                } let yY = 1 == vY,
                pY = yY == (1 == (qY < QY ? AQ[qY] : lY)) ? yY ? 1 : 2 : lY;
              for (let QY = qY, lY = HY, vY = lY ? bY[lY - 1].to : YY; QY > VY;) QY == vY && (QY = bY[--lY].from, vY = lY ? bY[lY - 1].to : YY), AQ[--QY] = pY;
              VY = qY
            } else vY = qY, VY++
          }
        }
      }(HY, vY, lY, BY), LQ(YY, HY, vY, QY, bY, lY, qY)
    }

    function PQ(YY, QY, bY) {
      if (!YY) return [new DQ(0, 0, QY == ZQ ? 1 : 0)];
      if (QY == pQ && !bY.length && !eQ.test(YY)) return rQ(YY.length);
      if (bY.length)
        for (; YY.length > AQ.length;) AQ[AQ.length] = 256;
      let lY = [],
        HY = QY == pQ ? 0 : 1;
      return mQ(YY, HY, HY, bY, 0, YY.length, lY), lY
    }

    function rQ(YY) {
      return [new DQ(0, YY, 0)]
    }
    let jQ = "";

    function cQ(YY, QY, bY, HY, vY) {
      var qY;
      let BY = HY.head - YY.from,
        VY = DQ.find(QY, BY, null !== (qY = HY.bidiLevel) && void 0 !== qY ? qY : -1, HY.assoc),
        yY = QY[VY],
        pY = yY.side(vY, bY);
      if (BY == pY) {
        let YY = VY += vY ? 1 : -1;
        if (YY < 0 || YY >= QY.length) return null;
        yY = QY[VY = YY], BY = yY.side(!vY, bY), pY = yY.side(vY, bY)
      }
      let ZY = (0, lY.X)(YY.text, BY, yY.forward(vY, bY));
      (ZY < yY.from || ZY > yY.to) && (ZY = pY), jQ = YY.text.slice(Math.min(BY, ZY), Math.max(BY, ZY));
      let fY = VY == (vY ? QY.length - 1 : 0) ? null : QY[VY + (vY ? 1 : -1)];
      return fY && ZY == pY && fY.level + (vY ? 0 : 1) < yY.level ? lY.k.cursor(fY.side(!vY, bY) + YY.from, fY.forward(vY, bY) ? 1 : -1, fY.level) : lY.k.cursor(ZY + YY.from, yY.forward(vY, bY) ? -1 : 1, yY.level)
    }

    function hQ(YY, QY, bY) {
      for (let lY = QY; lY < bY; lY++) {
        let QY = KQ(YY.charCodeAt(lY));
        if (1 == QY) return pQ;
        if (2 == QY || 4 == QY) return ZQ
      }
      return pQ
    }
    const wQ = lY.r.define(),
      dQ = lY.r.define(),
      gQ = lY.r.define(),
      zQ = lY.r.define(),
      iQ = lY.r.define(),
      uQ = lY.r.define(),
      OQ = lY.r.define(),
      WQ = lY.r.define(),
      tQ = lY.r.define(),
      EQ = lY.r.define({
        combine: YY => YY.some((YY => YY))
      }),
      UQ = lY.r.define({
        combine: YY => YY.some((YY => YY))
      }),
      NQ = lY.r.define();
    class IQ {
      constructor(YY, QY, bY, lY, HY) {
        let vY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = YY, this.y = QY, this.x = bY, this.yMargin = lY, this.xMargin = HY, this.isSnapshot = vY
      }
      map(YY) {
        return YY.empty ? this : new IQ(this.range.map(YY), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(YY) {
        return this.range.to <= YY.doc.length ? this : new IQ(lY.k.cursor(YY.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const sQ = lY.F.define({
        map: (YY, QY) => YY.map(QY)
      }),
      nQ = lY.F.define();

    function MQ(YY, QY, bY) {
      let lY = YY.facet(zQ);
      lY.length ? lY[0](QY) : window.onerror && window.onerror(String(QY), bY, void 0, void 0, QY) || (bY ? console.error(bY + ":", QY) : console.error(QY))
    }
    const aQ = lY.r.define({
      combine: YY => !YY.length || YY[0]
    });
    let XQ = 0;
    const TQ = lY.r.define({
      combine: YY => YY.filter(((QY, bY) => {
        for (let lY = 0; lY < bY; lY++)
          if (YY[lY].plugin == QY.plugin) return !1;
        return !0
      }))
    });
    class RQ {
      constructor(YY, QY, bY, lY, HY) {
        this.id = YY, this.create = QY, this.domEventHandlers = bY, this.domEventObservers = lY, this.baseExtensions = HY(this), this.extension = this.baseExtensions.concat(TQ.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(YY) {
        return this.baseExtensions.concat(TQ.of({
          plugin: this,
          arg: YY
        }))
      }
      static define(YY, QY) {
        const {
          eventHandlers: bY,
          eventObservers: lY,
          provide: HY,
          cl: vY
        } = QY || {};
        return new RQ(XQ++, YY, bY, lY, (YY => {
          let QY = [];
          return vY && QY.push(Yb.of((QY => {
            let bY = QY.plugin(YY);
            return bY ? vY(bY) : gY.none
          }))), HY && QY.push(HY(YY)), QY
        }))
      }
      static fromClass(YY, QY) {
        return RQ.define(((QY, bY) => new YY(QY, bY)), QY)
      }
    }
    class SQ {
      constructor(YY) {
        this.spec = YY, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(YY) {
        if (this.value) {
          if (this.mustUpdate) {
            let YY = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(YY)
            } catch (QY) {
              if (MQ(YY.state, QY, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (bY) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(YY, this.spec.arg)
        } catch (QY) {
          MQ(YY.state, QY, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(YY) {
        var QY;
        if (null === (QY = this.value) || void 0 === QY ? void 0 : QY.destroy) try {
          this.value.destroy()
        } catch (bY) {
          MQ(YY.state, bY, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const JQ = lY.r.define(),
      kQ = lY.r.define(),
      Yb = lY.r.define(),
      Qb = lY.r.define(),
      bb = lY.r.define(),
      lb = lY.r.define(),
      Hb = lY.r.define();

    function vb(YY, QY) {
      let bY = YY.state.facet(Hb);
      if (!bY.length) return bY;
      let HY = bY.map((QY => QY instanceof Function ? QY(YY) : QY)),
        vY = [];
      return lY.z.spans(HY, QY.from, QY.to, {
        point() {},
        span(YY, bY, lY, HY) {
          let qY = YY - QY.from,
            BY = bY - QY.from,
            VY = vY;
          for (let vY = lY.length - 1; vY >= 0; vY--, HY--) {
            let YY, bY = lY[vY].spec.bidiIsolate;
            if (null == bY && (bY = hQ(QY.text, qY, BY)), HY > 0 && VY.length && (YY = VY[VY.length - 1]).to == qY && YY.direction == bY) YY.to = BY, VY = YY.inner;
            else {
              let YY = {
                from: qY,
                to: BY,
                direction: bY,
                inner: []
              };
              VY.push(YY), VY = YY.inner
            }
          }
        }
      }), vY
    }
    const qb = lY.r.define();

    function Bb(YY) {
      let QY = 0,
        bY = 0,
        lY = 0,
        HY = 0;
      for (let vY of YY.state.facet(qb)) {
        let qY = vY(YY);
        qY && (null != qY.left && (QY = Math.max(QY, qY.left)), null != qY.right && (bY = Math.max(bY, qY.right)), null != qY.top && (lY = Math.max(lY, qY.top)), null != qY.bottom && (HY = Math.max(HY, qY.bottom)))
      }
      return {
        left: QY,
        right: bY,
        top: lY,
        bottom: HY
      }
    }
    const Vb = lY.r.define();
    class yb {
      constructor(YY, QY, bY, lY) {
        this.fromA = YY, this.toA = QY, this.fromB = bY, this.toB = lY
      }
      join(YY) {
        return new yb(Math.min(this.fromA, YY.fromA), Math.max(this.toA, YY.toA), Math.min(this.fromB, YY.fromB), Math.max(this.toB, YY.toB))
      }
      addToSet(YY) {
        let QY = YY.length,
          bY = this;
        for (; QY > 0; QY--) {
          let lY = YY[QY - 1];
          if (!(lY.fromA > bY.toA)) {
            if (lY.toA < bY.fromA) break;
            bY = bY.join(lY), YY.splice(QY - 1, 1)
          }
        }
        return YY.splice(QY, 0, bY), YY
      }
      static extendWithRanges(YY, QY) {
        if (0 == QY.length) return YY;
        let bY = [];
        for (let lY = 0, HY = 0, vY = 0;;) {
          let qY = lY < YY.length ? YY[lY].fromB : 1e9,
            BY = HY < QY.length ? QY[HY] : 1e9,
            VY = Math.min(qY, BY);
          if (1e9 == VY) break;
          let yY = VY + vY,
            pY = VY,
            ZY = yY;
          for (;;)
            if (HY < QY.length && QY[HY] <= pY) {
              let bY = QY[HY + 1];
              HY += 2, pY = Math.max(pY, bY);
              for (let QY = lY; QY < YY.length && YY[QY].fromB <= pY; QY++) vY = YY[QY].toA - YY[QY].toB;
              ZY = Math.max(ZY, bY + vY)
            } else {
              if (!(lY < YY.length && YY[lY].fromB <= pY)) break;
              {
                let QY = YY[lY++];
                pY = Math.max(pY, QY.toB), ZY = Math.max(ZY, QY.toA), vY = QY.toA - QY.toB
              }
            } bY.push(new yb(yY, ZY, VY, pY))
        }
        return bY
      }
    }
    class pb {
      constructor(YY, QY, bY) {
        this.view = YY, this.state = QY, this.transactions = bY, this.flags = 0, this.startState = YY.state, this.changes = lY.ChangeSet.empty(this.startState.doc.length);
        for (let lY of bY) this.changes = this.changes.compose(lY.changes);
        let HY = [];
        this.changes.iterChangedRanges(((YY, QY, bY, lY) => HY.push(new yb(YY, QY, bY, lY)))), this.changedRanges = HY
      }
      static create(YY, QY, bY) {
        return new pb(YY, QY, bY)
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
        return this.transactions.some((YY => YY.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const Zb = [];
    class fb {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = YY, this.length = QY, this.flags = bY, this.parent = null, YY.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return Zb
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
      sync(YY) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let YY = this.domAttrs;
          YY && function(YY, QY) {
            for (let bY = YY.attributes.length - 1; bY >= 0; bY--) {
              let lY = YY.attributes[bY].name;
              null == QY[lY] && YY.removeAttribute(lY)
            }
            for (let bY in QY) {
              let lY = QY[bY];
              "style" == bY ? YY.style.cssText = lY : YY.getAttribute(bY) != lY && YY.setAttribute(bY, lY)
            }
          }(this.dom, YY)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(YY) {
        this.dom = YY, YY.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let bY of this.children) {
          if (bY == YY) return QY;
          QY += bY.length + bY.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(YY) {
        return this.posBefore(YY) + YY.length
      }
      covers(YY) {
        return !0
      }
      coordsIn(YY, QY) {
        return null
      }
      domPosFor(YY, QY) {
        let bY = nY(this.dom),
          lY = this.length ? YY > 0 : QY > 0;
        return new VQ(this.parent.dom, bY + (lY ? 1 : 0), 0 == YY || YY == this.length)
      }
      markDirty(YY) {
        this.flags &= -3, YY && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let YY = this; YY; YY = YY.parent)
          if (YY instanceof Fb) return YY;
        return null
      }
      static get(YY) {
        return YY.cmTile
      }
    }
    class Cb extends fb {
      constructor(YY) {
        super(YY, 0), this._children = []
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
      append(YY) {
        this.children.push(YY), YY.parent = this
      }
      sync(YY) {
        if (2 & this.flags) return;
        super.sync(YY);
        let QY, bY = this.dom,
          lY = null,
          HY = (null === YY || void 0 === YY ? void 0 : YY.node) == bY ? YY : null,
          vY = 0;
        for (let qY of this.children) {
          if (qY.sync(YY), vY += qY.length + qY.breakAfter, QY = lY ? lY.nextSibling : bY.firstChild, HY && QY != qY.dom && (HY.written = !0), qY.dom.parentNode == bY)
            for (; QY && QY != qY.dom;) QY = ob(QY);
          else bY.insertBefore(qY.dom, QY);
          lY = qY.dom
        }
        for (QY = lY ? lY.nextSibling : bY.firstChild, HY && QY && (HY.written = !0); QY;) QY = ob(QY);
        this.length = vY
      }
    }

    function ob(YY) {
      let QY = YY.nextSibling;
      return YY.parentNode.removeChild(YY), QY
    }
    class Fb extends Cb {
      constructor(YY, QY) {
        super(QY), this.view = YY
      }
      owns(YY) {
        for (; YY; YY = YY.parent)
          if (YY == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(YY) {
        for (;;) {
          if (!YY) return null;
          let QY = fb.get(YY);
          if (QY && this.owns(QY)) return QY;
          YY = YY.parentNode
        }
      }
      blockTiles(YY) {
        for (let QY = [], bY = this, lY = 0, HY = 0;;)
          if (lY == bY.children.length) {
            if (!QY.length) return;
            bY = bY.parent, bY.breakAfter && HY++, lY = QY.pop()
          } else {
            let vY = bY.children[lY++];
            if (vY instanceof xb) QY.push(lY), bY = vY, lY = 0;
            else {
              let QY = HY + vY.length,
                bY = YY(vY, HY);
              if (void 0 !== bY) return bY;
              HY = QY + vY.breakAfter
            }
          }
      }
      resolveBlock(YY, QY) {
        let bY, lY, HY = -1,
          vY = -1;
        if (this.blockTiles(((qY, BY) => {
            let VY = BY + qY.length;
            if (YY >= BY && YY <= VY) {
              if (qY.isWidget() && QY >= -1 && QY <= 1) {
                if (32 & qY.flags) return !0;
                16 & qY.flags && (bY = void 0)
              }(BY < YY || YY == VY && (QY < -1 ? qY.length : qY.covers(1))) && (!bY || !qY.isWidget() && bY.isWidget()) && (bY = qY, HY = YY - BY), (VY > YY || YY == BY && (QY > 1 ? qY.length : qY.covers(-1))) && (!lY || !qY.isWidget() && lY.isWidget()) && (lY = qY, vY = YY - BY)
            }
          })), !bY && !lY) throw new Error("No tile at position " + YY);
        return bY && QY < 0 || !lY ? {
          tile: bY,
          offset: HY
        } : {
          tile: lY,
          offset: vY
        }
      }
    }
    class xb extends Cb {
      constructor(YY, QY) {
        super(YY), this.wrapper = QY
      }
      isBlock() {
        return !0
      }
      covers(YY) {
        return !!this.children.length && (YY < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (YY, QY) {
        let bY = new xb(QY || document.createElement(YY.tagName), YY);
        return QY || (bY.flags |= 4), bY
      }
    }
    class Kb extends Cb {
      constructor(YY, QY) {
        super(YY), this.attrs = QY
      }
      isLine() {
        return !0
      }
      static start(YY, QY, bY) {
        let lY = new Kb(QY || document.createElement("div"), YY);
        return QY && bY || (lY.flags |= 4), lY
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(YY, QY, bY) {
        let lY = null,
          HY = -1,
          vY = null,
          qY = -1;
        ! function YY(BY, VY) {
          for (let yY = 0, pY = 0; yY < BY.children.length && pY <= VY; yY++) {
            let ZY = BY.children[yY],
              fY = pY + ZY.length;
            fY >= VY && (ZY.isComposite() ? YY(ZY, VY - pY) : (!vY || vY.isHidden && (QY > 0 || bY && eb(vY, ZY))) && (fY > VY || 32 & ZY.flags) ? (vY = ZY, qY = VY - pY) : (pY < VY || 16 & ZY.flags && !ZY.isHidden) && (lY = ZY, HY = VY - pY)), pY = fY
          }
        }(this, YY);
        let BY = (QY < 0 ? lY : vY) || lY || vY;
        return BY ? {
          tile: BY,
          offset: BY == lY ? HY : qY
        } : null
      }
      coordsIn(YY, QY) {
        let bY = this.resolveInline(YY, QY, !0);
        return bY ? bY.tile.coordsIn(Math.max(0, bY.offset), QY) : function(YY) {
          let QY = YY.dom.lastChild;
          if (!QY) return YY.dom.getBoundingClientRect();
          let bY = IY(QY);
          return bY[bY.length - 1] || null
        }(this)
      }
      domIn(YY, QY) {
        let bY = this.resolveInline(YY, QY);
        if (bY) {
          let {
            tile: YY,
            offset: lY
          } = bY;
          if (this.dom.contains(YY.dom)) return YY.isText() ? new VQ(YY.dom, Math.min(YY.dom.nodeValue.length, lY)) : YY.domPosFor(lY, 16 & YY.flags ? 1 : 32 & YY.flags ? -1 : QY);
          let HY = bY.tile.parent,
            vY = !1;
          for (let QY of HY.children) {
            if (vY) return new VQ(QY.dom, 0);
            QY == bY.tile && (vY = !0)
          }
        }
        return new VQ(this.dom, 0)
      }
    }

    function eb(YY, QY) {
      let bY = YY.coordsIn(0, 1),
        lY = QY.coordsIn(0, 1);
      return bY && lY && lY.top < bY.bottom
    }
    class Db extends Cb {
      constructor(YY, QY) {
        super(YY), this.mark = QY
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (YY, QY) {
        let bY = new Db(QY || document.createElement(YY.tagName), YY);
        return QY || (bY.flags |= 4), bY
      }
    }
    class Gb extends fb {
      constructor(YY, QY) {
        super(YY, QY.length), this.text = QY
      }
      sync(YY) {
        2 & this.flags || (super.sync(YY), this.dom.nodeValue != this.text && (YY && YY.node == this.dom && (YY.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(YY, QY) {
        let bY = this.dom.nodeValue.length;
        YY > bY && (YY = bY);
        let lY = YY,
          HY = YY,
          vY = 0;
        0 == YY && QY < 0 || YY == bY && QY >= 0 ? mY.chrome || mY.gecko || (YY ? (lY--, vY = 1) : HY < bY && (HY++, vY = -1)) : QY < 0 ? lY-- : HY < bY && HY++;
        let qY = lQ(this.dom, lY, HY).getClientRects();
        if (!qY.length) return null;
        let BY = qY[(vY ? vY < 0 : QY >= 0) ? 0 : qY.length - 1];
        return mY.safari && !vY && 0 == BY.width && (BY = Array.prototype.find.call(qY, (YY => YY.width)) || BY), vY ? TY(BY, vY < 0) : BY || null
      }
      static of (YY, QY) {
        let bY = new Gb(QY || document.createTextNode(YY), YY);
        return QY || (bY.flags |= 2), bY
      }
    }
    class Ab extends fb {
      constructor(YY, QY, bY, lY) {
        super(YY, QY, lY), this.widget = bY
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(YY) {
        return !(48 & this.flags) && (this.flags & (YY < 0 ? 64 : 128)) > 0
      }
      coordsIn(YY, QY) {
        return this.coordsInWidget(YY, QY, !1)
      }
      coordsInWidget(YY, QY, bY) {
        let lY = this.widget.coordsAt(this.dom, YY, QY);
        if (lY) return lY;
        if (bY) return TY(this.dom.getBoundingClientRect(), this.length ? 0 == YY : QY <= 0);
        {
          let QY = this.dom.getClientRects(),
            bY = null;
          if (!QY.length) return null;
          let lY = !!(16 & this.flags) || !(32 & this.flags) && YY > 0;
          for (let HY = lY ? QY.length - 1 : 0; bY = QY[HY], !(YY > 0 ? 0 == HY : HY == QY.length - 1 || bY.top < bY.bottom); HY += lY ? -1 : 1);
          return TY(bY, !lY)
        }
      }
      get overrideDOMText() {
        if (!this.length) return lY.H.empty;
        let {
          root: YY
        } = this;
        if (!YY) return lY.H.empty;
        let QY = this.posAtStart;
        return YY.view.state.doc.slice(QY, QY + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (YY, QY, bY, lY, HY) {
        return HY || (HY = YY.toDOM(QY), YY.editable || (HY.contentEditable = "false")), new Ab(HY, bY, YY, lY)
      }
    }
    class Lb extends fb {
      constructor(YY) {
        let QY = document.createElement("img");
        QY.className = "cm-widgetBuffer", QY.setAttribute("aria-hidden", "true"), super(QY, 0, YY)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return lY.H.empty
      }
      coordsIn(YY) {
        return this.dom.getBoundingClientRect()
      }
    }
    class mb {
      constructor(YY) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = YY
      }
      advance(YY, QY, bY) {
        let {
          tile: lY,
          index: HY,
          beforeBreak: vY,
          parents: qY
        } = this;
        for (; YY || QY > 0;)
          if (lY.isComposite())
            if (vY) {
              if (!YY) break;
              bY && bY.break(), YY--, vY = !1
            } else if (HY == lY.children.length) {
          if (!YY && !qY.length) break;
          bY && bY.leave(lY), vY = !!lY.breakAfter, ({
            tile: lY,
            index: HY
          } = qY.pop()), HY++
        } else {
          let BY = lY.children[HY],
            VY = BY.breakAfter;
          !(QY > 0 ? BY.length <= YY : BY.length < YY) || bY && !1 === bY.skip(BY, 0, BY.length) && BY.isComposite ? (qY.push({
            tile: lY,
            index: HY
          }), lY = BY, HY = 0, bY && BY.isComposite() && bY.enter(BY)) : (vY = !!VY, HY++, YY -= BY.length)
        } else if (HY == lY.length) vY = !!lY.breakAfter, ({
          tile: lY,
          index: HY
        } = qY.pop()), HY++;
        else {
          if (!YY) break;
          {
            let QY = Math.min(YY, lY.length - HY);
            bY && bY.skip(lY, HY, HY + QY), YY -= QY, HY += QY
          }
        }
        return this.tile = lY, this.index = HY, this.beforeBreak = vY, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Pb {
      constructor(YY, QY, bY, lY) {
        this.from = YY, this.to = QY, this.wrapper = bY, this.rank = lY
      }
    }
    class rb {
      constructor(YY, QY, bY) {
        this.cache = YY, this.root = QY, this.blockWrappers = bY, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(YY, QY, bY, lY) {
        var HY;
        this.flushBuffer();
        let vY = this.ensureMarks(QY, bY),
          qY = vY.lastChild;
        if (qY && qY.isText() && !(8 & qY.flags) && qY.length + YY.length < 512) {
          this.cache.reused.set(qY, 2), (vY.children[vY.children.length - 1] = new Gb(qY.dom, qY.text + YY)).parent = vY
        } else vY.append(lY || Gb.of(YY, null === (HY = this.cache.find(Gb)) || void 0 === HY ? void 0 : HY.dom));
        this.pos += YY.length, this.afterWidget = null
      }
      addComposition(YY, QY) {
        let bY = this.curLine;
        bY.dom != QY.line.dom && (bY.setDOM(this.cache.reused.has(QY.line) ? zb(QY.line.dom) : QY.line.dom), this.cache.reused.set(QY.line, 2));
        let lY = bY;
        for (let qY = QY.marks.length - 1; qY >= 0; qY--) {
          let YY = QY.marks[qY],
            bY = lY.lastChild;
          if (bY instanceof Db && bY.mark.eq(YY.mark)) bY.dom != YY.dom && bY.setDOM(zb(YY.dom)), lY = bY;
          else {
            if (this.cache.reused.get(YY)) {
              let QY = fb.get(YY.dom);
              QY && QY.setDOM(zb(YY.dom))
            }
            let QY = Db.of(YY.mark, YY.dom);
            lY.append(QY), lY = QY
          }
          this.cache.reused.set(YY, 2)
        }
        let HY = fb.get(YY.text);
        HY && this.cache.reused.set(HY, 2);
        let vY = new Gb(YY.text, YY.text.nodeValue);
        vY.flags |= 8, lY.append(vY)
      }
      addInlineWidget(YY, QY, bY) {
        let lY = this.afterWidget && 48 & YY.flags && (48 & this.afterWidget.flags) == (48 & YY.flags);
        lY || this.flushBuffer();
        let HY = this.ensureMarks(QY, bY);
        lY || 16 & YY.flags || HY.append(this.getBuffer(1)), HY.append(YY), this.pos += YY.length, this.afterWidget = YY
      }
      addMark(YY, QY, bY) {
        this.flushBuffer(), this.ensureMarks(QY, bY).append(YY), this.pos += YY.length, this.afterWidget = null
      }
      addBlockWidget(YY) {
        this.getBlockPos().append(YY), this.pos += YY.length, this.lastBlock = YY, this.endLine()
      }
      continueWidget(YY) {
        (this.afterWidget || this.lastBlock).length += YY, this.pos += YY
      }
      addLineStart(YY, QY) {
        var bY;
        YY || (YY = gb);
        let lY = Kb.start(YY, QY || (null === (bY = this.cache.find(Kb)) || void 0 === bY ? void 0 : bY.dom), !!QY);
        this.getBlockPos().append(this.lastBlock = this.curLine = lY)
      }
      addLine(YY) {
        this.getBlockPos().append(YY), this.pos += YY.length, this.lastBlock = YY, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(YY) {
        this.blockPosCovered() || this.addLineStart(YY)
      }
      ensureLine(YY) {
        this.curLine || this.addLineStart(YY)
      }
      ensureMarks(YY, QY) {
        var bY;
        let lY = this.curLine;
        for (let HY = YY.length - 1; HY >= 0; HY--) {
          let vY, qY = YY[HY];
          if (QY > 0 && (vY = lY.lastChild) && vY instanceof Db && vY.mark.eq(qY)) lY = vY, QY--;
          else {
            let YY = Db.of(qY, null === (bY = this.cache.find(Db, (YY => YY.mark.eq(qY)))) || void 0 === bY ? void 0 : bY.dom);
            lY.append(YY), lY = YY, QY = 0
          }
        }
        return lY
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let YY = this.curLine.lastChild;
          YY && db(this.curLine, !1) && ("BR" == YY.dom.nodeName || !YY.isWidget() || mY.ios && db(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(ub, 0, 32) || new Ab(ub.toDOM(), 0, ub, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let YY = this.wrappers.length - 1; YY >= 0; YY--) this.wrappers[YY].to < this.pos && this.wrappers.splice(YY, 1);
        for (let YY = this.blockWrappers; YY.value && YY.from <= this.pos; YY.next())
          if (YY.to >= this.pos) {
            let QY = new Pb(YY.from, YY.to, YY.value, YY.rank),
              bY = this.wrappers.length;
            for (; bY > 0 && (this.wrappers[bY - 1].rank - QY.rank || this.wrappers[bY - 1].to - QY.to) < 0;) bY--;
            this.wrappers.splice(bY, 0, QY)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var YY;
        this.updateBlockWrappers();
        let QY = this.root;
        for (let bY of this.wrappers) {
          let lY = QY.lastChild;
          if (bY.from < this.pos && lY instanceof xb && lY.wrapper.eq(bY.wrapper)) QY = lY;
          else {
            let lY = xb.of(bY.wrapper, null === (YY = this.cache.find(xb, (YY => YY.wrapper.eq(bY.wrapper)))) || void 0 === YY ? void 0 : YY.dom);
            QY.append(lY), QY = lY
          }
        }
        return QY
      }
      blockPosCovered() {
        let YY = this.lastBlock;
        return null != YY && !YY.breakAfter && (!YY.isWidget() || (160 & YY.flags) > 0)
      }
      getBuffer(YY) {
        let QY = 2 | (YY < 0 ? 16 : 32),
          bY = this.cache.find(Lb, void 0, 1);
        return bY && (bY.flags = QY), bY || new Lb(QY)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class jb {
      constructor(YY) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = YY.iter()
      }
      skip(YY) {
        this.textOff + YY <= this.text.length ? this.textOff += YY : (this.skipCount += YY - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(YY) {
        if (this.textOff == this.text.length) {
          let {
            value: QY,
            lineBreak: bY,
            done: lY
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, lY) throw new Error("Ran out of text content when drawing inline views");
          this.text = QY;
          let HY = this.textOff = Math.min(YY, QY.length);
          return bY ? null : QY.slice(0, HY)
        }
        let QY = Math.min(this.text.length, this.textOff + YY),
          bY = this.text.slice(this.textOff, QY);
        return this.textOff = QY, bY
      }
    }
    const cb = [Ab, Kb, Gb, Db, Lb, xb, Fb];
    for (let dq = 0; dq < cb.length; dq++) cb[dq].bucket = dq;
    class hb {
      constructor(YY) {
        this.view = YY, this.buckets = cb.map((() => [])), this.index = cb.map((() => 0)), this.reused = new Map
      }
      add(YY) {
        let QY = YY.constructor.bucket,
          bY = this.buckets[QY];
        bY.length < 6 ? bY.push(YY) : bY[this.index[QY] = (this.index[QY] + 1) % 6] = YY
      }
      find(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          lY = YY.bucket,
          HY = this.buckets[lY],
          vY = this.index[lY];
        for (let qY = HY.length - 1; qY >= 0; qY--) {
          let YY = (qY + vY) % HY.length,
            BY = HY[YY];
          if ((!QY || QY(BY)) && !this.reused.has(BY)) return HY.splice(YY, 1), YY < vY && this.index[lY]--, this.reused.set(BY, bY), BY
        }
        return null
      }
      findWidget(YY, QY, bY) {
        let lY = this.buckets[0];
        if (lY.length)
          for (let HY = 0, vY = 0;; HY++) {
            if (HY == lY.length) {
              if (vY) return null;
              vY = 1, HY = 0
            }
            let qY = lY[HY];
            if (!this.reused.has(qY) && (0 == vY ? qY.widget.compare(YY) : qY.widget.constructor == YY.constructor && YY.updateDOM(qY.dom, this.view, qY.widget))) return lY.splice(HY, 1), HY < this.index[0] && this.index[0]--, qY.widget == YY && qY.length == QY && (497 & qY.flags) == bY ? (this.reused.set(qY, 1), qY) : (this.reused.set(qY, 2), new Ab(qY.dom, QY, YY, -498 & qY.flags | bY))
          }
      }
      reuse(YY) {
        return this.reused.set(YY, 1), YY
      }
      maybeReuse(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(YY)) return this.reused.set(YY, QY), YY.dom
      }
      clear() {
        for (let YY = 0; YY < this.buckets.length; YY++) this.buckets[YY].length = this.index[YY] = 0
      }
    }
    class wb {
      constructor(YY, QY, bY, HY, vY) {
        this.view = YY, this.cl = HY, this.disallowBlockEffectsFor = vY, this.openWidget = !1, this.openMarks = 0, this.cache = new hb(YY), this.text = new jb(YY.state.doc), this.builder = new rb(this.cache, new Fb(YY, YY.contentDOM), lY.z.iter(bY)), this.cache.reused.set(QY, 2), this.old = new mb(QY), this.reuseWalker = {
          skip: (YY, QY, bY) => {
            if (this.cache.add(YY), YY.isComposite()) return !1
          },
          enter: YY => this.cache.add(YY),
          leave: () => {},
          break: () => {}
        }
      }
      run(YY, QY) {
        let bY = QY && this.getCompositionContext(QY.text);
        for (let lY = 0, HY = 0, vY = 0;;) {
          let qY = vY < YY.length ? YY[vY++] : null,
            BY = qY ? qY.fromA : this.old.root.length;
          if (BY > lY) {
            let YY = BY - lY;
            this.preserve(YY, !vY, !qY), lY = BY, HY += YY
          }
          if (!qY) break;
          QY && qY.fromA <= QY.range.fromA && qY.toA >= QY.range.toA ? (this.forward(qY.fromA, QY.range.fromA, QY.range.fromA < QY.range.toA ? 1 : -1), this.emit(HY, QY.range.fromB), this.cache.clear(), this.builder.addComposition(QY, bY), this.text.skip(QY.range.toB - QY.range.fromB), this.forward(QY.range.fromA, qY.toA), this.emit(QY.range.toB, qY.toB)) : (this.forward(qY.fromA, qY.toA), this.emit(HY, qY.toB)), HY = qY.toB, lY = qY.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(YY, QY, bY) {
        let lY = function(YY) {
            let QY = [];
            for (let bY = YY.parents.length; bY > 1; bY--) {
              let lY = bY == YY.parents.length ? YY.tile : YY.parents[bY].tile;
              lY instanceof Db && QY.push(lY.mark)
            }
            return QY
          }(this.old),
          HY = this.openMarks;
        this.old.advance(YY, bY ? 1 : -1, {
          skip: (YY, QY, bY) => {
            if (YY.isWidget())
              if (this.openWidget) this.builder.continueWidget(bY - QY);
              else {
                let vY = bY > 0 || QY < YY.length ? Ab.of(YY.widget, this.view, bY - QY, 496 & YY.flags, this.cache.maybeReuse(YY)) : this.cache.reuse(YY);
                256 & vY.flags ? (vY.flags &= -2, this.builder.addBlockWidget(vY)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(vY, lY, HY), HY = lY.length)
              }
            else if (YY.isText()) this.builder.ensureLine(null), QY || bY != YY.length || this.cache.reused.has(YY) ? (this.cache.add(YY), this.builder.addText(YY.text.slice(QY, bY), lY, HY)) : this.builder.addText(YY.text, lY, HY, this.cache.reuse(YY)), HY = lY.length;
            else if (YY.isLine()) YY.flags &= -2, this.cache.reused.set(YY, 1), this.builder.addLine(YY);
            else if (YY instanceof Lb) this.cache.add(YY);
            else {
              if (!(YY instanceof Db)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(YY, lY, HY), this.cache.reused.set(YY, 1), HY = lY.length
            }
            this.openWidget = !1
          },
          enter: YY => {
            YY.isLine() ? this.builder.addLineStart(YY.attrs, this.cache.maybeReuse(YY)) : (this.cache.add(YY), YY instanceof Db && lY.unshift(YY.mark)), this.openWidget = !1
          },
          leave: YY => {
            YY.isLine() ? lY.length && (lY.length = HY = 0) : YY instanceof Db && (lY.shift(), HY = Math.min(HY, lY.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(YY)
      }
      emit(YY, QY) {
        let bY = null,
          HY = this.builder,
          vY = 0,
          qY = lY.z.spans(this.cl, YY, QY, {
            point: (YY, QY, lY, qY, BY, VY) => {
              if (lY instanceof uY) {
                if (this.disallowBlockEffectsFor[VY]) {
                  if (lY.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (QY > this.view.state.doc.lineAt(YY).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (vY = qY.length, BY > qY.length) HY.continueWidget(QY - YY);
                else {
                  let vY = lY.widget || (lY.block ? ib.block : ib.inline),
                    VY = function(YY) {
                      let QY = YY.isReplace ? (YY.startSide < 0 ? 64 : 0) | (YY.endSide > 0 ? 128 : 0) : YY.startSide > 0 ? 32 : 16;
                      YY.block && (QY |= 256);
                      return QY
                    }(lY),
                    yY = this.cache.findWidget(vY, QY - YY, VY) || Ab.of(vY, this.view, QY - YY, VY);
                  lY.block ? (lY.startSide > 0 && HY.addLineStartIfNotCovered(bY), HY.addBlockWidget(yY)) : (HY.ensureLine(bY), HY.addInlineWidget(yY, qY, BY))
                }
                bY = null
              } else bY = function(YY, QY) {
                let bY = QY.spec.attributes,
                  lY = QY.spec.class;
                if (!bY && !lY) return YY;
                YY || (YY = {
                  class: "cm-line"
                });
                bY && PY(bY, YY);
                lY && (YY.class += " " + lY);
                return YY
              }(bY, lY);
              QY > YY && this.text.skip(QY - YY)
            },
            span: (YY, QY, lY, vY) => {
              for (let qY = YY; qY < QY;) {
                let BY = this.text.next(Math.min(512, QY - qY));
                null == BY ? (HY.addLineStartIfNotCovered(bY), HY.addBreak(), qY++) : (HY.ensureLine(bY), HY.addText(BY, lY, qY == YY ? vY : lY.length), qY += BY.length), bY = null
              }
            }
          });
        HY.addLineStartIfNotCovered(bY), this.openWidget = qY > vY, this.openMarks = qY
      }
      forward(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        QY - YY <= 10 ? this.old.advance(QY - YY, bY, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(QY - YY - 10, -1), this.old.advance(5, bY, this.reuseWalker))
      }
      getCompositionContext(YY) {
        let QY = [],
          bY = null;
        for (let lY = YY.parentNode;; lY = lY.parentNode) {
          let YY = fb.get(lY);
          if (lY == this.view.contentDOM) break;
          YY instanceof Db ? QY.push(YY) : (null === YY || void 0 === YY ? void 0 : YY.isLine()) ? bY = YY : YY instanceof xb || ("DIV" != lY.nodeName || bY || lY == this.view.contentDOM ? bY || QY.push(Db.of(new zY({
            tagName: lY.nodeName.toLowerCase(),
            attributes: hY(lY)
          }), lY)) : bY = new Kb(lY, gb))
        }
        return {
          line: bY,
          marks: QY
        }
      }
    }

    function db(YY, QY) {
      let bY = YY => {
        for (let lY of YY.children)
          if ((QY ? lY.isText() : lY.length) || bY(lY)) return !0;
        return !1
      };
      return bY(YY)
    }
    const gb = {
      class: "cm-line"
    };

    function zb(YY) {
      let QY = fb.get(YY);
      return QY && QY.setDOM(YY.cloneNode()), YY
    }
    class ib extends wY {
      constructor(YY) {
        super(), this.tag = YY
      }
      eq(YY) {
        return YY.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(YY) {
        return YY.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    ib.inline = new ib("span"), ib.block = new ib("div");
    const ub = new class extends wY {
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
    class Ob {
      constructor(YY) {
        this.view = YY, this.cl = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = gY.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Fb(YY, YY.contentDOM), this.updateInner([new yb(0, 0, 0, YY.state.doc.length)], null)
      }
      update(YY) {
        var QY;
        let bY = YY.changedRanges;
        this.minWidth > 0 && bY.length && (bY.every((YY => {
          let {
            fromA: QY,
            toA: bY
          } = YY;
          return bY < this.minWidthFrom || QY > this.minWidthTo
        })) ? (this.minWidthFrom = YY.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = YY.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(YY);
        let HY = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (QY = this.domChanged) || void 0 === QY ? void 0 : QY.newSel) ? HY = this.domChanged.newSel.head : function(YY, QY) {
          let bY = !1;
          QY && YY.iterChangedRanges(((YY, lY) => {
            YY < QY.to && lY > QY.from && (bY = !0)
          }));
          return bY
        }(YY.changes, this.hasComposition) || YY.selectionSet || (HY = YY.state.selection.main.head));
        let vY = HY > -1 ? function(YY, QY, bY) {
          let lY = tb(YY, bY);
          if (!lY) return null;
          let {
            node: HY,
            from: vY,
            to: qY
          } = lY, BY = HY.nodeValue;
          if (/[\n\r]/.test(BY)) return null;
          if (YY.state.doc.sliceString(lY.from, lY.to) != BY) return null;
          let VY = QY.invertedDesc;
          return {
            range: new yb(VY.mapPos(vY), VY.mapPos(qY), vY, qY),
            text: HY
          }
        }(this.view, YY.changes, HY) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: QY,
            to: lY
          } = this.hasComposition;
          bY = new yb(QY, lY, YY.changes.mapPos(QY, -1), YY.changes.mapPos(lY, 1)).addToSet(bY.slice())
        }
        this.hasComposition = vY ? {
          from: vY.range.fromB,
          to: vY.range.toB
        } : null, (mY.ie || mY.chrome) && !vY && YY && YY.state.doc.lines != YY.startState.doc.lines && (this.forceSelection = !0);
        let qY = this.cl,
          BY = this.blockWrappers;
        this.updateDeco();
        let VY = function(YY, QY, bY) {
          let HY = new Eb;
          return lY.z.compare(YY, QY, bY, HY), HY.changes
        }(qY, this.cl, YY.changes);
        VY.length && (bY = yb.extendWithRanges(bY, VY));
        let yY = function(YY, QY, bY) {
          let HY = new Ub;
          return lY.z.compare(YY, QY, bY, HY), HY.changes
        }(BY, this.blockWrappers, YY.changes);
        return yY.length && (bY = yb.extendWithRanges(bY, yY)), vY && !bY.some((YY => YY.fromA <= vY.range.fromA && YY.toA >= vY.range.toA)) && (bY = vY.range.addToSet(bY.slice())), !(2 & this.tile.flags && 0 == bY.length) && (this.updateInner(bY, vY), YY.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(YY, QY) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: bY
        } = this.view;
        bY.ignore((() => {
          if (QY || YY.length) {
            let bY = this.tile,
              lY = new wb(this.view, bY, this.blockWrappers, this.cl, this.dynamicDecorationMap);
            QY && fb.get(QY.text) && lY.cache.reused.set(fb.get(QY.text), 2), this.tile = lY.run(YY, QY), Wb(bY, lY.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let lY = mY.chrome || mY.ios ? {
            node: bY.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(lY), !lY || !lY.written && bY.selectionRange.focusNode == lY.node && this.tile.dom.contains(lY.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let lY = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let HY of this.tile.children) HY.isWidget() && HY.widget instanceof Nb && lY.push(HY.dom);
        bY.updateGaps(lY)
      }
      updateEditContextFormatting(YY) {
        this.editContextFormatting = this.editContextFormatting.map(YY.changes);
        for (let QY of YY.transactions)
          for (let YY of QY.effects) YY.is(nQ) && (this.editContextFormatting = YY.value)
      }
      updateSelection() {
        let YY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: QY
        } = this.tile, bY = this.view.root.activeElement, lY = bY == QY, HY = !lY && !(this.view.state.facet(aQ) || QY.tabIndex > -1) && NY(QY, this.view.observer.selectionRange) && !(bY && QY.contains(bY));
        if (!(lY || YY || HY)) return;
        let vY = this.forceSelection;
        this.forceSelection = !1;
        let qY, BY, VY = this.view.state.selection.main;
        if (VY.empty ? BY = qY = this.inlineDOMNearPos(VY.anchor, VY.assoc || 1) : (BY = this.inlineDOMNearPos(VY.head, VY.head == VY.from ? 1 : -1), qY = this.inlineDOMNearPos(VY.anchor, VY.anchor == VY.from ? 1 : -1)), mY.gecko && VY.empty && !this.hasComposition && (1 == (yY = qY).node.nodeType && yY.node.firstChild && (0 == yY.offset || "false" == yY.node.childNodes[yY.offset - 1].contentEditable) && (yY.offset == yY.node.childNodes.length || "false" == yY.node.childNodes[yY.offset].contentEditable))) {
          let YY = document.createTextNode("");
          this.view.observer.ignore((() => qY.node.insertBefore(YY, qY.node.childNodes[qY.offset] || null))), qY = BY = new VQ(YY, 0), vY = !0
        }
        var yY;
        let pY = this.view.observer.selectionRange;
        !vY && pY.focusNode && (sY(qY.node, qY.offset, pY.anchorNode, pY.anchorOffset) && sY(BY.node, BY.offset, pY.focusNode, pY.focusOffset) || this.suppressWidgetCursorChange(pY, VY)) || (this.view.observer.ignore((() => {
          mY.android && mY.chrome && QY.contains(pY.focusNode) && function(YY, QY) {
            for (let bY = YY; bY && bY != QY; bY = bY.assignedSlot || bY.parentNode)
              if (1 == bY.nodeType && "false" == bY.contentEditable) return !0;
            return !1
          }(pY.focusNode, QY) && (QY.blur(), QY.focus({
            preventScroll: !0
          }));
          let YY = EY(this.view.root);
          if (YY)
            if (VY.empty) {
              if (mY.gecko) {
                let YY = (lY = qY.node, vY = qY.offset, 1 != lY.nodeType ? 0 : (vY && "false" == lY.childNodes[vY - 1].contentEditable ? 1 : 0) | (vY < lY.childNodes.length && "false" == lY.childNodes[vY].contentEditable ? 2 : 0));
                if (YY && 3 != YY) {
                  let QY = (1 == YY ? qQ : BQ)(qY.node, qY.offset);
                  QY && (qY = new VQ(QY.node, QY.offset))
                }
              }
              YY.collapse(qY.node, qY.offset), null != VY.bidiLevel && void 0 !== YY.caretBidiLevel && (YY.caretBidiLevel = VY.bidiLevel)
            } else if (YY.extend) {
            YY.collapse(qY.node, qY.offset);
            try {
              YY.extend(BY.node, BY.offset)
            } catch (yY) {}
          } else {
            let QY = document.createRange();
            VY.anchor > VY.head && ([qY, BY] = [BY, qY]), QY.setEnd(BY.node, BY.offset), QY.setStart(qY.node, qY.offset), YY.removeAllRanges(), YY.addRange(QY)
          } else;
          var lY, vY;
          HY && this.view.root.activeElement == QY && (QY.blur(), bY && bY.focus())
        })), this.view.observer.setSelectionRange(qY, BY)), this.impreciseAnchor = qY.precise ? null : new VQ(pY.anchorNode, pY.anchorOffset), this.impreciseHead = BY.precise ? null : new VQ(pY.focusNode, pY.focusOffset)
      }
      suppressWidgetCursorChange(YY, QY) {
        return this.hasComposition && QY.empty && sY(YY.focusNode, YY.focusOffset, YY.anchorNode, YY.anchorOffset) && this.posFromDOM(YY.focusNode, YY.focusOffset) == QY.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: YY
        } = this, QY = YY.state.selection.main, bY = EY(YY.root), {
          anchorNode: lY,
          anchorOffset: HY
        } = YY.observer.selectionRange;
        if (!bY || !QY.empty || !QY.assoc || !bY.modify) return;
        let vY = this.lineAt(QY.head, QY.assoc);
        if (!vY) return;
        let qY = vY.posAtStart;
        if (QY.head == qY || QY.head == qY + vY.length) return;
        let BY = this.coordsAt(QY.head, -1),
          VY = this.coordsAt(QY.head, 1);
        if (!BY || !VY || BY.bottom > VY.top) return;
        let yY = this.domAtPos(QY.head + QY.assoc, QY.assoc);
        bY.collapse(yY.node, yY.offset), bY.modify("move", QY.assoc < 0 ? "forward" : "backward", "lineboundary"), YY.observer.readSelectionRange();
        let pY = YY.observer.selectionRange;
        YY.docView.posFromDOM(pY.anchorNode, pY.anchorOffset) != QY.from && bY.collapse(lY, HY)
      }
      posFromDOM(YY, QY) {
        let bY = this.tile.nearest(YY);
        if (!bY) return 2 & this.tile.dom.compareDocumentPosition(YY) ? 0 : this.view.state.doc.length;
        let lY = bY.posAtStart;
        if (!bY.isComposite()) return bY.isText() ? YY == bY.dom ? lY + QY : lY + (QY ? bY.length : 0) : lY;
        {
          let HY;
          if (YY == bY.dom) HY = bY.dom.childNodes[QY];
          else {
            let lY = 0 == XY(YY) ? 0 : 0 == QY ? -1 : 1;
            for (;;) {
              let QY = YY.parentNode;
              if (QY == bY.dom) break;
              0 == lY && QY.firstChild != QY.lastChild && (lY = YY == QY.firstChild ? -1 : 1), YY = QY
            }
            HY = lY < 0 ? YY : YY.nextSibling
          }
          if (HY == bY.dom.firstChild) return lY;
          for (; HY && !fb.get(HY);) HY = HY.nextSibling;
          if (!HY) return lY + bY.length;
          for (let YY = 0, QY = lY;; YY++) {
            let lY = bY.children[YY];
            if (lY.dom == HY) return QY;
            QY += lY.length + lY.breakAfter
          }
        }
      }
      domAtPos(YY, QY) {
        let {
          tile: bY,
          offset: lY
        } = this.tile.resolveBlock(YY, QY);
        return bY.isWidget() ? bY.domPosFor(YY, QY) : bY.domIn(lY, QY)
      }
      inlineDOMNearPos(YY, QY) {
        let bY, lY, HY = -1,
          vY = !1,
          qY = -1,
          BY = !1;
        return this.tile.blockTiles(((QY, VY) => {
          if (QY.isWidget()) {
            if (32 & QY.flags && VY >= YY) return !0;
            16 & QY.flags && (vY = !0)
          } else {
            let yY = VY + QY.length;
            if (VY <= YY && (bY = QY, HY = YY - VY, vY = yY < YY), yY >= YY && !lY && (lY = QY, qY = YY - VY, BY = VY > YY), VY > YY && lY) return !0
          }
        })), bY || lY ? (vY && lY ? bY = null : BY && bY && (lY = null), bY && QY < 0 || !lY ? bY.domIn(HY, QY) : lY.domIn(qY, QY)) : this.domAtPos(YY, QY)
      }
      coordsAt(YY, QY) {
        let {
          tile: bY,
          offset: lY
        } = this.tile.resolveBlock(YY, QY);
        return bY.isWidget() ? bY.widget instanceof Nb ? null : bY.coordsInWidget(lY, QY, !0) : bY.coordsIn(lY, QY)
      }
      lineAt(YY, QY) {
        let {
          tile: bY
        } = this.tile.resolveBlock(YY, QY);
        return bY.isLine() ? bY : null
      }
      coordsForChar(YY) {
        let {
          tile: QY,
          offset: bY
        } = this.tile.resolveBlock(YY, 1);
        if (!QY.isLine()) return null;
        return function YY(QY, bY) {
          if (QY.isComposite())
            for (let lY of QY.children) {
              if (lY.length >= bY) {
                let QY = YY(lY, bY);
                if (QY) return QY
              }
              if ((bY -= lY.length) < 0) break
            } else if (QY.isText() && bY < QY.length) {
              let YY = (0, lY.X)(QY.text, bY);
              if (YY == bY) return null;
              let HY = lQ(QY.dom, bY, YY).getClientRects();
              for (let QY = 0; QY < HY.length; QY++) {
                let YY = HY[QY];
                if (QY == HY.length - 1 || YY.top < YY.bottom && YY.left < YY.right) return YY
              }
            } return null
        }(QY, bY)
      }
      measureVisibleLineHeights(YY) {
        let QY = [],
          {
            from: bY,
            to: lY
          } = YY,
          HY = this.view.contentDOM.clientWidth,
          vY = HY > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          qY = -1,
          BY = this.view.textDirection == yQ.LTR,
          VY = 0,
          yY = (YY, pY, ZY) => {
            for (let fY = 0; fY < YY.children.length && !(pY > lY); fY++) {
              let lY = YY.children[fY],
                CY = pY + lY.length,
                oY = lY.dom.getBoundingClientRect(),
                {
                  height: FY
                } = oY;
              if (ZY && !fY && (VY += oY.top - ZY.top), lY instanceof xb) CY > bY && yY(lY, pY, oY);
              else if (pY >= bY && (VY > 0 && QY.push(-VY), QY.push(FY + VY), VY = 0, vY)) {
                let YY = lY.dom.lastChild,
                  QY = YY ? IY(YY) : [];
                if (QY.length) {
                  let YY = QY[QY.length - 1],
                    bY = BY ? YY.right - oY.left : oY.right - YY.left;
                  bY > qY && (qY = bY, this.minWidth = HY, this.minWidthFrom = pY, this.minWidthTo = CY)
                }
              }
              ZY && fY == YY.children.length - 1 && (VY += ZY.bottom - oY.bottom), pY = CY + lY.breakAfter
            }
          };
        return yY(this.tile, 0, null), QY
      }
      textDirectionAt(YY) {
        let {
          tile: QY
        } = this.tile.resolveBlock(YY, 1);
        return "rtl" == getComputedStyle(QY.dom).direction ? yQ.RTL : yQ.LTR
      }
      measureTextSize() {
        let YY = this.tile.blockTiles((YY => {
          if (YY.isLine() && YY.children.length && YY.length <= 20) {
            let QY, bY = 0;
            for (let lY of YY.children) {
              if (!lY.isText() || /[^ -~]/.test(lY.text)) return;
              let YY = IY(lY.dom);
              if (1 != YY.length) return;
              bY += YY[0].width, QY = YY[0].height
            }
            if (bY) return {
              lineHeight: YY.dom.getBoundingClientRect().height,
              charWidth: bY / YY.length,
              textHeight: QY
            }
          }
        }));
        if (YY) return YY;
        let QY, bY, lY, HY = document.createElement("div");
        return HY.className = "cm-line", HY.style.width = "99999px", HY.style.position = "absolute", HY.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(HY);
          let YY = IY(HY.firstChild)[0];
          QY = HY.getBoundingClientRect().height, bY = YY && YY.width ? YY.width / 27 : 7, lY = YY && YY.height ? YY.height : QY, HY.remove()
        })), {
          lineHeight: QY,
          charWidth: bY,
          textHeight: lY
        }
      }
      computeBlockGapDeco() {
        let YY = [],
          QY = this.view.viewState;
        for (let bY = 0, lY = 0;; lY++) {
          let HY = lY == QY.viewports.length ? null : QY.viewports[lY],
            vY = HY ? HY.from - 1 : this.view.state.doc.length;
          if (vY > bY) {
            let lY = (QY.lineBlockAt(vY).bottom - QY.lineBlockAt(bY).top) / this.view.scaleY;
            YY.push(gY.replace({
              widget: new Nb(lY),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(bY, vY))
          }
          if (!HY) break;
          bY = HY.to + 1
        }
        return gY.set(YY)
      }
      updateDeco() {
        let YY = 1,
          QY = this.view.state.facet(Yb).map((QY => (this.dynamicDecorationMap[YY++] = "function" == typeof QY) ? QY(this.view) : QY)),
          bY = !1,
          HY = this.view.state.facet(bb).map(((YY, QY) => {
            let lY = "function" == typeof YY;
            return lY && (bY = !0), lY ? YY(this.view) : YY
          }));
        for (HY.length && (this.dynamicDecorationMap[YY++] = bY, QY.push(lY.z.join(HY))), this.cl = [this.editContextFormatting, ...QY, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; YY < this.cl.length;) this.dynamicDecorationMap[YY++] = !1;
        this.blockWrappers = this.view.state.facet(Qb).map((YY => "function" == typeof YY ? YY(this.view) : YY))
      }
      scrollIntoView(YY) {
        var QY;
        if (YY.isSnapshot) {
          let QY = this.view.viewState.lineBlockAt(YY.range.head);
          return this.view.scrollDOM.scrollTop = QY.top - YY.yMargin, void(this.view.scrollDOM.scrollLeft = YY.xMargin)
        }
        for (let pY of this.view.state.facet(NQ)) try {
          if (pY(this.view, YY.range, YY)) return !0
        } catch (yY) {
          MQ(this.view.state, yY, "scroll handler")
        }
        let bY, {
            range: lY
          } = YY,
          HY = this.coordsAt(lY.head, null !== (QY = lY.assoc) && void 0 !== QY ? QY : lY.empty ? 0 : lY.head > lY.anchor ? -1 : 1);
        if (!HY) return;
        !lY.empty && (bY = this.coordsAt(lY.anchor, lY.anchor > lY.head ? -1 : 1)) && (HY = {
          left: Math.min(HY.left, bY.left),
          top: Math.min(HY.top, bY.top),
          right: Math.max(HY.right, bY.right),
          bottom: Math.max(HY.bottom, bY.bottom)
        });
        let vY = Bb(this.view),
          qY = {
            left: HY.left - vY.left,
            top: HY.top - vY.top,
            right: HY.right + vY.right,
            bottom: HY.bottom + vY.bottom
          },
          {
            offsetWidth: BY,
            offsetHeight: VY
          } = this.view.scrollDOM;
        if (function(YY, QY, bY, lY, HY, vY, qY, BY) {
            let VY = YY.ownerDocument,
              yY = VY.defaultView || window;
            for (let pY = YY, ZY = !1; pY && !ZY;)
              if (1 == pY.nodeType) {
                let YY, fY = pY == VY.body,
                  CY = 1,
                  oY = 1;
                if (fY) YY = RY(yY);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(pY).position) && (ZY = !0), pY.scrollHeight <= pY.clientHeight && pY.scrollWidth <= pY.clientWidth) {
                    pY = pY.assignedSlot || pY.parentNode;
                    continue
                  }
                  let QY = pY.getBoundingClientRect();
                  ({
                    scaleX: CY,
                    scaleY: oY
                  } = SY(pY, QY)), YY = {
                    left: QY.left,
                    right: QY.left + pY.clientWidth * CY,
                    top: QY.top,
                    bottom: QY.top + pY.clientHeight * oY
                  }
                }
                let FY = 0,
                  xY = 0;
                if ("nearest" == HY) QY.top < YY.top + qY ? (xY = QY.top - (YY.top + qY), bY > 0 && QY.bottom > YY.bottom + xY && (xY = QY.bottom - YY.bottom + qY)) : QY.bottom > YY.bottom - qY && (xY = QY.bottom - YY.bottom + qY, bY < 0 && QY.top - xY < YY.top && (xY = QY.top - (YY.top + qY)));
                else {
                  let lY = QY.bottom - QY.top,
                    vY = YY.bottom - YY.top;
                  xY = ("center" == HY && lY <= vY ? QY.top + lY / 2 - vY / 2 : "start" == HY || "center" == HY && bY < 0 ? QY.top - qY : QY.bottom - vY + qY) - YY.top
                }
                if ("nearest" == lY ? QY.left < YY.left + vY ? (FY = QY.left - (YY.left + vY), bY > 0 && QY.right > YY.right + FY && (FY = QY.right - YY.right + vY)) : QY.right > YY.right - vY && (FY = QY.right - YY.right + vY, bY < 0 && QY.left < YY.left + FY && (FY = QY.left - (YY.left + vY))) : FY = ("center" == lY ? QY.left + (QY.right - QY.left) / 2 - (YY.right - YY.left) / 2 : "start" == lY == BY ? QY.left - vY : QY.right - (YY.right - YY.left) + vY) - YY.left, FY || xY)
                  if (fY) yY.scrollBy(FY, xY);
                  else {
                    let YY = 0,
                      bY = 0;
                    if (xY) {
                      let YY = pY.scrollTop;
                      pY.scrollTop += xY / oY, bY = (pY.scrollTop - YY) * oY
                    }
                    if (FY) {
                      let QY = pY.scrollLeft;
                      pY.scrollLeft += FY / CY, YY = (pY.scrollLeft - QY) * CY
                    }
                    QY = {
                      left: QY.left - YY,
                      top: QY.top - bY,
                      right: QY.right - YY,
                      bottom: QY.bottom - bY
                    }, YY && Math.abs(YY - FY) < 1 && (lY = "nearest"), bY && Math.abs(bY - xY) < 1 && (HY = "nearest")
                  } if (fY) break;
                (QY.top < YY.top || QY.bottom > YY.bottom || QY.left < YY.left || QY.right > YY.right) && (QY = {
                  left: Math.max(QY.left, YY.left),
                  right: Math.min(QY.right, YY.right),
                  top: Math.max(QY.top, YY.top),
                  bottom: Math.min(QY.bottom, YY.bottom)
                }), pY = pY.assignedSlot || pY.parentNode
              } else {
                if (11 != pY.nodeType) break;
                pY = pY.host
              }
          }(this.view.scrollDOM, qY, lY.head < lY.anchor ? -1 : 1, YY.x, YY.y, Math.max(Math.min(YY.xMargin, BY), -BY), Math.max(Math.min(YY.yMargin, VY), -VY), this.view.textDirection == yQ.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (HY.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || HY.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let YY = this.view.docView.lineAt(lY.head, 1);
          YY && YY.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(YY) {
        let QY = YY => YY.isWidget() || YY.children.some(QY);
        return QY(this.tile.resolveBlock(YY, 1).tile)
      }
      destroy() {
        Wb(this.tile)
      }
    }

    function Wb(YY, QY) {
      let bY = null === QY || void 0 === QY ? void 0 : QY.get(YY);
      if (1 != bY) {
        null == bY && YY.destroy();
        for (let bY of YY.children) Wb(bY, QY)
      }
    }

    function tb(YY, QY) {
      let bY = YY.observer.selectionRange;
      if (!bY.focusNode) return null;
      let lY = qQ(bY.focusNode, bY.focusOffset),
        HY = BQ(bY.focusNode, bY.focusOffset),
        vY = lY || HY;
      if (HY && lY && HY.node != lY.node) {
        let QY = fb.get(HY.node);
        if (!QY || QY.isText() && QY.text != HY.node.nodeValue) vY = HY;
        else if (YY.docView.lastCompositionAfterCursor) {
          let YY = fb.get(lY.node);
          !YY || YY.isText() && YY.text != lY.node.nodeValue || (vY = HY)
        }
      }
      if (YY.docView.lastCompositionAfterCursor = vY != lY, !vY) return null;
      let qY = QY - vY.offset;
      return {
        from: qY,
        to: qY + vY.node.nodeValue.length,
        node: vY.node
      }
    }
    let Eb = class {
      constructor() {
        this.changes = []
      }
      compareRange(YY, QY) {
        WY(YY, QY, this.changes)
      }
      comparePoint(YY, QY) {
        WY(YY, QY, this.changes)
      }
      boundChange(YY) {
        WY(YY, YY, this.changes)
      }
    };
    class Ub {
      constructor() {
        this.changes = []
      }
      compareRange(YY, QY) {
        WY(YY, QY, this.changes)
      }
      comparePoint() {}
      boundChange(YY) {
        WY(YY, YY, this.changes)
      }
    }
    class Nb extends wY {
      constructor(YY) {
        super(), this.height = YY
      }
      toDOM() {
        let YY = document.createElement("div");
        return YY.className = "cm-gap", this.updateDOM(YY), YY
      }
      eq(YY) {
        return YY.height == this.height
      }
      updateDOM(YY) {
        return YY.style.height = this.height + "px", !0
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

    function Ib(YY, QY, bY) {
      let lY = YY.lineBlockAt(QY);
      if (Array.isArray(lY.type)) {
        let YY;
        for (let HY of lY.type) {
          if (HY.from > QY) break;
          if (!(HY.to < QY)) {
            if (HY.from < QY && HY.to > QY) return HY;
            YY && (HY.type != dY.Text || YY.type == HY.type && !(bY < 0 ? HY.from < QY : HY.to > QY)) || (YY = HY)
          }
        }
        return YY || lY
      }
      return lY
    }

    function sb(YY, QY, bY, lY) {
      let HY = YY.state.doc.lineAt(QY.head),
        vY = YY.bidiSpans(HY),
        qY = YY.textDirectionAt(HY.from);
      for (let BY = QY, VY = null;;) {
        let QY = cQ(HY, vY, qY, BY, bY),
          yY = jQ;
        if (!QY) {
          if (HY.number == (bY ? YY.state.doc.lines : 1)) return BY;
          yY = "\n", HY = YY.state.doc.line(HY.number + (bY ? 1 : -1)), vY = YY.bidiSpans(HY), QY = YY.visualLineSide(HY, !bY)
        }
        if (VY) {
          if (!VY(yY)) return BY
        } else {
          if (!lY) return QY;
          VY = lY(yY)
        }
        BY = QY
      }
    }

    function nb(YY, QY, bY) {
      for (;;) {
        let lY = 0;
        for (let HY of YY) HY.between(QY - 1, QY + 1, ((YY, HY, vY) => {
          if (QY > YY && QY < HY) {
            let vY = lY || bY || (QY - YY < HY - QY ? -1 : 1);
            QY = vY < 0 ? YY : HY, lY = vY
          }
        }));
        if (!lY) return QY
      }
    }

    function Mb(YY, QY) {
      let bY = null;
      for (let HY = 0; HY < QY.TZ.length; HY++) {
        let vY = QY.TZ[HY],
          qY = null;
        if (vY.empty) {
          let QY = nb(YY, vY.from, 0);
          QY != vY.from && (qY = lY.k.cursor(QY, -1))
        } else {
          let QY = nb(YY, vY.from, -1),
            bY = nb(YY, vY.to, 1);
          QY == vY.from && bY == vY.to || (qY = lY.k.range(vY.from == vY.anchor ? QY : bY, vY.from == vY.head ? QY : bY))
        }
        qY && (bY || (bY = QY.TZ.slice()), bY[HY] = qY)
      }
      return bY ? lY.k.create(bY, QY.mainIndex) : QY
    }

    function ab(YY, QY, bY) {
      let HY = nb(YY.state.facet(lb).map((QY => QY(YY))), bY.from, QY.head > bY.from ? -1 : 1);
      return HY == bY.from ? bY : lY.k.cursor(HY, HY < bY.from ? 1 : -1)
    }
    class Xb {
      constructor(YY, QY) {
        this.pos = YY, this.assoc = QY
      }
    }

    function Tb(YY, QY, bY, HY) {
      let vY, qY = YY.contentDOM.getBoundingClientRect(),
        BY = qY.top + YY.viewState.paddingTop,
        {
          x: VY,
          y: yY
        } = QY,
        pY = yY - BY;
      for (;;) {
        if (pY < 0) return new Xb(0, 1);
        if (pY > YY.viewState.docHeight) return new Xb(YY.state.doc.length, -1);
        if (vY = YY.elementAtHeight(pY), null == HY) break;
        if (vY.type == dY.Text) {
          if (HY < 0 ? vY.to < YY.viewport.from : vY.from > YY.viewport.to) break;
          let QY = YY.docView.coordsAt(HY < 0 ? vY.from : vY.to, HY > 0 ? -1 : 1);
          if (QY && (HY < 0 ? QY.top <= pY + BY : QY.bottom >= pY + BY)) break
        }
        let QY = YY.viewState.heightOracle.textHeight / 2;
        pY = HY > 0 ? vY.bottom + QY : vY.top - QY
      }
      if (YY.viewport.from >= vY.to || YY.viewport.to <= vY.from) {
        if (bY) return null;
        if (vY.type == dY.Text) {
          let QY = function(YY, QY, bY, HY, vY) {
            let qY = Math.round((HY - QY.left) * YY.defaultCharacterWidth);
            if (YY.lineWrapping && bY.height > 1.5 * YY.defaultLineHeight) {
              let QY = YY.viewState.heightOracle.textHeight;
              qY += Math.floor((vY - bY.top - .5 * (YY.defaultLineHeight - QY)) / QY) * YY.viewState.heightOracle.lineLength
            }
            let BY = YY.state.sliceDoc(bY.from, bY.to);
            return bY.from + (0, lY.Z)(BY, qY, YY.state.tabSize)
          }(YY, qY, vY, VY, yY);
          return new Xb(QY, QY == vY.from ? 1 : -1)
        }
      }
      if (vY.type != dY.Text) return pY < (vY.top + vY.bottom) / 2 ? new Xb(vY.from, 1) : new Xb(vY.to, -1);
      let ZY = YY.docView.lineAt(vY.from, 2);
      return ZY && ZY.length == vY.length || (ZY = YY.docView.lineAt(vY.from, -2)), new Rb(YY, VY, yY, YY.textDirectionAt(vY.from)).scanTile(ZY, vY.from)
    }
    class Rb {
      constructor(YY, QY, bY, lY) {
        this.view = YY, this.x = QY, this.y = bY, this.baseDir = lY, this.line = null, this.spans = null
      }
      bidiSpansAt(YY) {
        return (!this.line || this.line.from > YY || this.line.to < YY) && (this.line = this.view.state.doc.lineAt(YY), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(YY, QY) {
        let {
          line: bY,
          spans: lY
        } = this.bidiSpansAt(YY);
        return lY[DQ.find(lY, YY - bY.from, -1, QY)].level == this.baseDir
      }
      dirAt(YY, QY) {
        let {
          line: bY,
          spans: lY
        } = this.bidiSpansAt(YY);
        return lY[DQ.find(lY, YY - bY.from, -1, QY)].dir
      }
      bidiIn(YY, QY) {
        let {
          spans: bY,
          line: lY
        } = this.bidiSpansAt(YY);
        return bY.length > 1 || bY.length && (bY[0].level != this.baseDir || bY[0].to + lY.from < QY)
      }
      scan(YY, QY) {
        let bY, lY, HY, vY = 0,
          qY = YY.length - 1,
          BY = new Set,
          VY = this.bidiIn(YY[0], YY[qY]),
          yY = -1,
          pY = 1e9;
        YY: for (; vY < qY;) {
          let ZY = qY - vY,
            fY = vY + qY >> 1;
          QY: if (BY.has(fY)) {
            let YY = vY + Math.floor(Math.random() * ZY);
            for (let QY = 0; QY < ZY; QY++) {
              if (!BY.has(YY)) {
                fY = YY;
                break QY
              }
              YY++, YY == qY && (YY = vY)
            }
            break YY
          } BY.add(fY);
          let CY = QY(fY);
          if (CY)
            for (let QY = 0; QY < CY.length; QY++) {
              let BY = CY[QY],
                ZY = 0;
              if (!(0 == BY.width && CY.length > 1)) {
                if (BY.bottom < this.y)(!bY || bY.bottom < BY.bottom) && (bY = BY), ZY = 1;
                else if (BY.top > this.y)(!lY || lY.top > BY.top) && (lY = BY), ZY = -1;
                else {
                  let YY = BY.left > this.x ? this.x - BY.left : BY.right < this.x ? this.x - BY.right : 0,
                    QY = Math.abs(YY);
                  QY < pY && (yY = fY, pY = QY, HY = BY), YY && (ZY = YY < 0 == (this.baseDir == yQ.LTR) ? -1 : 1)
                } - 1 != ZY || VY && !this.baseDirAt(YY[fY], 1) ? 1 != ZY || VY && !this.baseDirAt(YY[fY + 1], -1) || (vY = fY + 1) : qY = fY
              }
            }
        }
        if (!HY) {
          let HY = bY && (!lY || this.y - bY.bottom < lY.top - this.y) ? bY : lY;
          return this.y = (HY.top + HY.bottom) / 2, this.scan(YY, QY)
        }
        if (pY) {
          if (bY && bY.bottom > HY.top) return this.y = bY.bottom - 1, this.scan(YY, QY);
          if (lY && lY.top < HY.bottom) return this.y = lY.top + 1, this.scan(YY, QY)
        }
        let ZY = (VY ? this.dirAt(YY[yY], 1) : this.baseDir) == yQ.LTR;
        return {
          i: yY,
          after: this.x > (HY.left + HY.right) / 2 == ZY
        }
      }
      scanText(YY, QY) {
        let bY = [];
        for (let vY = 0; vY < YY.length; vY = (0, lY.X)(YY.text, vY)) bY.push(QY + vY);
        bY.push(QY + YY.length);
        let HY = this.scan(bY, (lY => {
          let HY = bY[lY] - QY,
            vY = bY[lY + 1] - QY;
          return lQ(YY.dom, HY, vY).getClientRects()
        }));
        return HY.after ? new Xb(bY[HY.i + 1], -1) : new Xb(bY[HY.i], 1)
      }
      scanTile(YY, QY) {
        if (!YY.length) return new Xb(QY, 1);
        if (1 == YY.children.length) {
          let bY = YY.children[0];
          if (bY.isText()) return this.scanText(bY, QY);
          if (bY.isComposite()) return this.scanTile(bY, QY)
        }
        let bY = [QY];
        for (let qY = 0, BY = QY; qY < YY.children.length; qY++) bY.push(BY += YY.children[qY].length);
        let lY = this.scan(bY, (QY => {
            let bY = YY.children[QY];
            return 48 & bY.flags ? null : (1 == bY.dom.nodeType ? bY.dom : lQ(bY.dom, 0, bY.length)).getClientRects()
          })),
          HY = YY.children[lY.i],
          vY = bY[lY.i];
        return HY.isText() ? this.scanText(HY, vY) : HY.isComposite() ? this.scanTile(HY, vY) : lY.after ? new Xb(bY[lY.i + 1], -1) : new Xb(vY, 1)
      }
    }
    const Sb = "\uffff";
    class Jb {
      constructor(YY, QY) {
        this.points = YY, this.view = QY, this.text = "", this.lineSeparator = QY.state.facet(lY.o.lineSeparator)
      }
      append(YY) {
        this.text += YY
      }
      lineBreak() {
        this.text += Sb
      }
      readRange(YY, QY) {
        if (!YY) return this;
        let bY = YY.parentNode;
        for (let lY = YY;;) {
          this.findPointBefore(bY, lY);
          let YY = this.text.length;
          this.readNode(lY);
          let HY = fb.get(lY),
            vY = lY.nextSibling;
          if (vY == QY) {
            (null === HY || void 0 === HY ? void 0 : HY.breakAfter) && !vY && bY != this.view.contentDOM && this.lineBreak();
            break
          }
          let qY = fb.get(vY);
          (HY && qY ? HY.breakAfter : (HY ? HY.breakAfter : MY(lY)) || MY(vY) && ("BR" != lY.nodeName || (null === HY || void 0 === HY ? void 0 : HY.isWidget())) && this.text.length > YY) && !Yl(vY, QY) && this.lineBreak(), lY = vY
        }
        return this.findPointBefore(bY, QY), this
      }
      readTextNode(YY) {
        let QY = YY.nodeValue;
        for (let bY of this.points) bY.node == YY && (bY.pos = this.text.length + Math.min(bY.offset, QY.length));
        for (let bY = 0, lY = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let HY, vY = -1,
            qY = 1;
          if (this.lineSeparator ? (vY = QY.indexOf(this.lineSeparator, bY), qY = this.lineSeparator.length) : (HY = lY.exec(QY)) && (vY = HY.index, qY = HY[0].length), this.append(QY.slice(bY, vY < 0 ? QY.length : vY)), vY < 0) break;
          if (this.lineBreak(), qY > 1)
            for (let QY of this.points) QY.node == YY && QY.pos > this.text.length && (QY.pos -= qY - 1);
          bY = vY + qY
        }
      }
      readNode(YY) {
        let QY = fb.get(YY),
          bY = QY && QY.overrideDOMText;
        if (null != bY) {
          this.findPointInside(YY, bY.length);
          for (let YY = bY.iter(); !YY.next().done;) YY.lineBreak ? this.lineBreak() : this.append(YY.value)
        } else 3 == YY.nodeType ? this.readTextNode(YY) : "BR" == YY.nodeName ? YY.nextSibling && this.lineBreak() : 1 == YY.nodeType && this.readRange(YY.firstChild, null)
      }
      findPointBefore(YY, QY) {
        for (let bY of this.points) bY.node == YY && YY.childNodes[bY.offset] == QY && (bY.pos = this.text.length)
      }
      findPointInside(YY, QY) {
        for (let bY of this.points)(3 == YY.nodeType ? bY.node == YY : YY.contains(bY.node)) && (bY.pos = this.text.length + (kb(YY, bY.node, bY.offset) ? QY : 0))
      }
    }

    function kb(YY, QY, bY) {
      for (;;) {
        if (!QY || bY < XY(QY)) return !1;
        if (QY == YY) return !0;
        bY = nY(QY) + 1, QY = QY.parentNode
      }
    }

    function Yl(YY, QY) {
      let bY;
      for (; YY != QY && YY; YY = YY.nextSibling) {
        let QY = fb.get(YY);
        if (!(null === QY || void 0 === QY ? void 0 : QY.isWidget())) return !1;
        QY && (bY || (bY = [])).push(QY)
      }
      if (bY)
        for (let lY of bY) {
          let YY = lY.overrideDOMText;
          if (null === YY || void 0 === YY ? void 0 : YY.length) return !1
        }
      return !0
    }
    class Ql {
      constructor(YY, QY) {
        this.node = YY, this.offset = QY, this.pos = -1
      }
    }
    class bl {
      constructor(YY, QY, bY, HY) {
        this.typeOver = HY, this.bounds = null, this.text = "", this.domChanged = QY > -1;
        let {
          impreciseHead: vY,
          impreciseAnchor: qY
        } = YY.docView, BY = YY.state.selection;
        if (YY.state.readOnly && QY > -1) this.newSel = null;
        else if (QY > -1 && (this.bounds = ll(YY.docView.tile, QY, bY, 0))) {
          let QY = vY || qY ? [] : function(YY) {
              let QY = [];
              if (YY.root.activeElement != YY.contentDOM) return QY;
              let {
                anchorNode: bY,
                anchorOffset: lY,
                focusNode: HY,
                focusOffset: vY
              } = YY.observer.selectionRange;
              bY && (QY.push(new Ql(bY, lY)), HY == bY && vY == lY || QY.push(new Ql(HY, vY)));
              return QY
            }(YY),
            bY = new Jb(QY, YY);
          bY.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = bY.text, this.newSel = function(YY, QY) {
            if (0 == YY.length) return null;
            let bY = YY[0].pos,
              HY = 2 == YY.length ? YY[1].pos : bY;
            return bY > -1 && HY > -1 ? lY.k.single(bY + QY, HY + QY) : null
          }(QY, this.bounds.from)
        } else {
          let QY = YY.observer.selectionRange,
            bY = vY && vY.node == QY.focusNode && vY.offset == QY.focusOffset || !UY(YY.contentDOM, QY.focusNode) ? BY.main.head : YY.docView.posFromDOM(QY.focusNode, QY.focusOffset),
            HY = qY && qY.node == QY.anchorNode && qY.offset == QY.anchorOffset || !UY(YY.contentDOM, QY.anchorNode) ? BY.main.anchor : YY.docView.posFromDOM(QY.anchorNode, QY.anchorOffset),
            VY = YY.viewport;
          if ((mY.ios || mY.chrome) && BY.main.empty && bY != HY && (VY.from > 0 || VY.to < YY.state.doc.length)) {
            let QY = Math.min(bY, HY),
              lY = Math.max(bY, HY),
              vY = VY.from - QY,
              qY = VY.to - lY;
            0 != vY && 1 != vY && 0 != QY || 0 != qY && -1 != qY && lY != YY.state.doc.length || (bY = 0, HY = YY.state.doc.length)
          }
          if (YY.inputState.composing > -1 && BY.TZ.length > 1) this.newSel = BY.replaceRange(lY.k.range(HY, bY));
          else if (YY.lineWrapping && HY == bY && (!BY.main.empty || BY.main.head != bY) && YY.inputState.lastTouchTime > Date.now() - 100) {
            let QY = YY.coordsAtPos(bY, -1),
              HY = 0;
            QY && (HY = YY.inputState.lastTouchY <= QY.bottom ? -1 : 1), this.newSel = lY.k.create([lY.k.cursor(bY, HY)])
          } else this.newSel = lY.k.single(HY, bY)
        }
      }
    }

    function ll(YY, QY, bY, lY) {
      if (YY.isComposite()) {
        let HY = -1,
          vY = -1,
          qY = -1,
          BY = -1;
        for (let VY = 0, yY = lY, pY = lY; VY < YY.children.length; VY++) {
          let lY = YY.children[VY],
            ZY = yY + lY.length;
          if (yY < QY && ZY > bY) return ll(lY, QY, bY, yY);
          if (ZY >= QY && -1 == HY && (HY = VY, vY = yY), yY > bY && lY.dom.parentNode == YY.dom) {
            qY = VY, BY = pY;
            break
          }
          pY = ZY, yY = ZY + lY.breakAfter
        }
        return {
          from: vY,
          to: BY < 0 ? lY + YY.length : BY,
          startDOM: (HY ? YY.children[HY - 1].dom.nextSibling : null) || YY.dom.firstChild,
          endDOM: qY < YY.children.length && qY >= 0 ? YY.children[qY].dom : null
        }
      }
      return YY.isText() ? {
        from: lY,
        to: lY + YY.length,
        startDOM: YY.dom,
        endDOM: YY.dom.nextSibling
      } : null
    }

    function Hl(YY, QY) {
      let bY, {
          newSel: HY
        } = QY,
        {
          state: vY
        } = YY,
        qY = vY.selection.main,
        BY = YY.inputState.lastKeyTime > Date.now() - 100 ? YY.inputState.lastKeyCode : -1;
      if (QY.bounds) {
        let {
          from: YY,
          to: HY
        } = QY.bounds, VY = qY.from, yY = null;
        (8 === BY || mY.android && QY.text.length < HY - YY) && (VY = qY.to, yY = "end");
        let pY, ZY, fY = vY.doc.sliceString(YY, HY, Sb);
        !qY.empty && qY.from >= YY && qY.to <= HY && (QY.typeOver || fY != QY.text) && fY.slice(0, qY.from - YY) == QY.text.slice(0, qY.from - YY) && fY.slice(qY.to - YY) == QY.text.slice(pY = QY.text.length - (fY.length - (qY.to - YY))) ? bY = {
          from: qY.from,
          to: qY.to,
          insert: lY.H.of(QY.text.slice(qY.from - YY, pY).split(Sb))
        } : (ZY = ql(fY, QY.text, VY - YY, yY)) && (mY.chrome && 13 == BY && ZY.toB == ZY.from + 2 && QY.text.slice(ZY.from, ZY.toB) == Sb + Sb && ZY.toB--, bY = {
          from: YY + ZY.from,
          to: YY + ZY.toA,
          insert: lY.H.of(QY.text.slice(ZY.from, ZY.toB).split(Sb))
        })
      } else HY && (!YY.hasFocus && vY.facet(aQ) || Bl(HY, qY)) && (HY = null);
      if (!bY && !HY) return !1;
      if ((mY.mac || mY.android) && bY && bY.from == bY.to && bY.from == qY.head - 1 && /^\. ?$/.test(bY.insert.toString()) && "off" == YY.contentDOM.getAttribute("autocorrect") ? (HY && 2 == bY.insert.length && (HY = lY.k.single(HY.main.anchor - 1, HY.main.head - 1)), bY = {
          from: bY.from,
          to: bY.to,
          insert: lY.H.of([bY.insert.toString().replace(".", " ")])
        }) : vY.doc.lineAt(qY.from).to < qY.to && YY.docView.lineHasWidget(qY.to) && YY.inputState.insertingTextAt > Date.now() - 50 ? bY = {
          from: qY.from,
          to: qY.to,
          insert: vY.toText(YY.inputState.insertingText)
        } : mY.chrome && bY && bY.from == bY.to && bY.from == qY.head && "\n " == bY.insert.toString() && YY.lineWrapping && (HY && (HY = lY.k.single(HY.main.anchor - 1, HY.main.head - 1)), bY = {
          from: qY.from,
          to: qY.to,
          insert: lY.H.of([" "])
        }), bY) return vl(YY, bY, HY, BY);
      if (HY && !Bl(HY, qY)) {
        let QY = !1,
          bY = "select";
        return YY.inputState.lastSelectionTime > Date.now() - 50 && ("select" == YY.inputState.lastSelectionOrigin && (QY = !0), bY = YY.inputState.lastSelectionOrigin, "select.pointer" == bY && (HY = Mb(vY.facet(lb).map((QY => QY(YY))), HY))), YY.dispatch({
          selection: HY,
          scrollIntoView: QY,
          userEvent: bY
        }), !0
      }
      return !1
    }

    function vl(YY, QY, bY) {
      let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (mY.ios && YY.inputState.flushIOSKey(QY)) return !0;
      let vY = YY.state.selection.main;
      if (mY.android && (QY.to == vY.to && (QY.from == vY.from || QY.from == vY.from - 1 && " " == YY.state.sliceDoc(QY.from, vY.from)) && 1 == QY.insert.length && 2 == QY.insert.lines && HQ(YY.contentDOM, "Enter", 13) || (QY.from == vY.from - 1 && QY.to == vY.to && 0 == QY.insert.length || 8 == HY && QY.insert.length < QY.to - QY.from && QY.to > vY.head) && HQ(YY.contentDOM, "Backspace", 8) || QY.from == vY.from && QY.to == vY.to + 1 && 0 == QY.insert.length && HQ(YY.contentDOM, "Delete", 46))) return !0;
      let qY, BY = QY.insert.toString();
      YY.inputState.composing >= 0 && YY.inputState.composing++;
      let VY = () => qY || (qY = function(YY, QY, bY) {
        let HY, vY = YY.state,
          qY = vY.selection.main,
          BY = -1;
        if (QY.from == QY.to && QY.from < qY.from || QY.from > qY.to) {
          let bY = QY.from < qY.from ? -1 : 1,
            lY = bY < 0 ? qY.from : qY.to,
            HY = nb(vY.facet(lb).map((QY => QY(YY))), lY, bY);
          QY.from == HY && (BY = HY)
        }
        if (BY > -1) HY = {
          changes: QY,
          selection: lY.k.cursor(QY.from + QY.insert.length, -1)
        };
        else if (QY.from >= qY.from && QY.to <= qY.to && QY.to - QY.from >= (qY.to - qY.from) / 3 && (!bY || bY.main.empty && bY.main.from == QY.from + QY.insert.length) && YY.inputState.composing < 0) {
          let bY = qY.from < QY.from ? vY.sliceDoc(qY.from, QY.from) : "",
            lY = qY.to > QY.to ? vY.sliceDoc(QY.to, qY.to) : "";
          HY = vY.replaceSelection(YY.state.toText(bY + QY.insert.sliceString(0, void 0, YY.state.lineBreak) + lY))
        } else {
          let BY = vY.changes(QY),
            VY = bY && bY.main.to <= BY.newLength ? bY.main : void 0;
          if (vY.selection.TZ.length > 1 && (YY.inputState.composing >= 0 || YY.inputState.compositionPendingChange) && QY.to <= qY.to + 10 && QY.to >= qY.to - 10) {
            let yY, pY = YY.state.sliceDoc(QY.from, QY.to),
              ZY = bY && tb(YY, bY.main.head);
            if (ZY) {
              let YY = QY.insert.length - (QY.to - QY.from);
              yY = {
                from: ZY.from,
                to: ZY.to - YY
              }
            } else yY = YY.state.doc.lineAt(qY.head);
            let fY = qY.to - QY.to;
            HY = vY.changeByRange((bY => {
              if (bY.from == qY.from && bY.to == qY.to) return {
                changes: BY,
                range: VY || bY.map(BY)
              };
              let HY = bY.to - fY,
                ZY = HY - pY.length;
              if (YY.state.sliceDoc(ZY, HY) != pY || HY >= yY.from && ZY <= yY.to) return {
                range: bY
              };
              let CY = vY.changes({
                  from: ZY,
                  to: HY,
                  insert: QY.insert
                }),
                oY = bY.to - qY.to;
              return {
                changes: CY,
                range: VY ? lY.k.range(Math.max(0, VY.anchor + oY), Math.max(0, VY.head + oY)) : bY.map(CY)
              }
            }))
          } else HY = {
            changes: BY,
            selection: VY && vY.selection.replaceRange(VY)
          }
        }
        let VY = "input.type";
        (YY.composing || YY.inputState.compositionPendingChange && YY.inputState.compositionEndedAt > Date.now() - 50) && (YY.inputState.compositionPendingChange = !1, VY += ".compose", YY.inputState.compositionFirstChange && (VY += ".start", YY.inputState.compositionFirstChange = !1));
        return vY.update(HY, {
          userEvent: VY,
          scrollIntoView: !0
        })
      }(YY, QY, bY));
      return YY.state.facet(uQ).some((bY => bY(YY, QY.from, QY.to, BY, VY))) || YY.dispatch(VY()), !0
    }

    function ql(YY, QY, bY, lY) {
      let HY = Math.min(YY.length, QY.length),
        vY = 0;
      for (; vY < HY && YY.charCodeAt(vY) == QY.charCodeAt(vY);) vY++;
      if (vY == HY && YY.length == QY.length) return null;
      let qY = YY.length,
        BY = QY.length;
      for (; qY > 0 && BY > 0 && YY.charCodeAt(qY - 1) == QY.charCodeAt(BY - 1);) qY--, BY--;
      if ("end" == lY) {
        bY -= qY + Math.max(0, vY - Math.min(qY, BY)) - vY
      }
      if (qY < vY && YY.length < QY.length) {
        vY -= bY <= vY && bY >= qY ? vY - bY : 0, BY = vY + (BY - qY), qY = vY
      } else if (BY < vY) {
        vY -= bY <= vY && bY >= BY ? vY - bY : 0, qY = vY + (qY - BY), BY = vY
      }
      return {
        from: vY,
        toA: qY,
        toB: BY
      }
    }

    function Bl(YY, QY) {
      return QY.head == YY.main.head && QY.anchor == YY.main.anchor
    }
    class Vl {
      setSelectionOrigin(YY) {
        this.lastSelectionOrigin = YY, this.lastSelectionTime = Date.now()
      }
      constructor(YY) {
        this.view = YY, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = YY.hasFocus, mY.safari && YY.contentDOM.addEventListener("input", (() => null)), mY.gecko && function(YY) {
          zl.has(YY) || (zl.add(YY), YY.addEventListener("copy", (() => {})), YY.addEventListener("cut", (() => {})))
        }(YY.contentDOM.ownerDocument)
      }
      handleEvent(YY) {
        (function(YY, QY) {
          if (!QY.bubbles) return !0;
          if (QY.defaultPrevented) return !1;
          for (let bY, lY = QY.target; lY != YY.contentDOM; lY = lY.parentNode)
            if (!lY || 11 == lY.nodeType || (bY = fb.get(lY)) && bY.isWidget() && !bY.isHidden && bY.widget.ignoreEvent(QY)) return !1;
          return !0
        })(this.view, YY) && !this.ignoreDuringComposition(YY) && ("keydown" == YY.type && this.keydown(YY) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(YY.type, YY))) : this.runHandlers(YY.type, YY)))
      }
      runHandlers(YY, QY) {
        let bY = this.handlers[YY];
        if (bY) {
          for (let YY of bY.observers) YY(this.view, QY);
          for (let YY of bY.handlers) {
            if (QY.defaultPrevented) break;
            if (YY(this.view, QY)) {
              QY.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(YY) {
        let QY = pl(YY),
          bY = this.handlers,
          lY = this.view.contentDOM;
        for (let HY in QY)
          if ("scroll" != HY) {
            let YY = !QY[HY].handlers.length,
              vY = bY[HY];
            vY && YY != !vY.handlers.length && (lY.removeEventListener(HY, this.handleEvent), vY = null), vY || lY.addEventListener(HY, this.handleEvent, {
              passive: YY
            })
          } for (let HY in bY) "scroll" == HY || QY[HY] || lY.removeEventListener(HY, this.handleEvent);
        this.handlers = QY
      }
      keydown(YY) {
        if (this.lastKeyCode = YY.keyCode, this.lastKeyTime = Date.now(), 9 == YY.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != YY.keyCode && Cl.indexOf(YY.keyCode) < 0 && (this.tabFocusMode = -1), mY.android && mY.chrome && !YY.synthetic && (13 == YY.keyCode || 8 == YY.keyCode)) return this.view.observer.delayAndroidKey(YY.key, YY.keyCode), !0;
        let QY;
        return !mY.ios || YY.synthetic || YY.altKey || YY.metaKey || YY.shiftKey || !((QY = Zl.find((QY => QY.keyCode == YY.keyCode))) && !YY.ctrlKey || fl.indexOf(YY.key) > -1 && YY.ctrlKey) ? (229 != YY.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = QY || YY, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(YY) {
        let QY = this.pendingIOSKey;
        return !!QY && (!("Enter" == QY.key && YY && YY.from < YY.to && /^\S+$/.test(YY.insert.toString())) && (this.pendingIOSKey = void 0, HQ(this.view.contentDOM, QY.key, QY.keyCode, QY instanceof KeyboardEvent ? QY : void 0)))
      }
      ignoreDuringComposition(YY) {
        return !(!/^key/.test(YY.type) || YY.synthetic) && (this.composing > 0 || !!(mY.safari && !mY.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(YY) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = YY
      }
      update(YY) {
        this.view.observer.update(YY), this.mouseSelection && this.mouseSelection.update(YY), this.draggedContent && YY.docChanged && (this.draggedContent = this.draggedContent.map(YY.changes)), YY.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function yl(YY, QY) {
      return (bY, lY) => {
        try {
          return QY.call(YY, lY, bY)
        } catch (HY) {
          MQ(bY.state, HY)
        }
      }
    }

    function pl(YY) {
      let QY = Object.create(null);

      function bY(YY) {
        return QY[YY] || (QY[YY] = {
          observers: [],
          handlers: []
        })
      }
      for (let lY of YY) {
        let YY = lY.spec,
          QY = YY && YY.plugin.domEventHandlers,
          HY = YY && YY.plugin.domEventObservers;
        if (QY)
          for (let vY in QY) {
            let YY = QY[vY];
            YY && bY(vY).handlers.push(yl(lY.value, YY))
          }
        if (HY)
          for (let vY in HY) {
            let YY = HY[vY];
            YY && bY(vY).observers.push(yl(lY.value, YY))
          }
      }
      for (let lY in xl) bY(lY).handlers.push(xl[lY]);
      for (let lY in Kl) bY(lY).observers.push(Kl[lY]);
      return QY
    }
    const Zl = [{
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
      fl = "dthko",
      Cl = [16, 17, 18, 20, 91, 92, 224, 225];

    function ol(YY) {
      return .7 * Math.max(0, YY) + 8
    }
    class Fl {
      constructor(YY, QY, bY, HY) {
        this.view = YY, this.startEvent = QY, this.style = bY, this.mustSelect = HY, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = QY, this.scrollParents = JY(YY.contentDOM), this.atoms = YY.state.facet(lb).map((QY => QY(YY)));
        let vY = YY.contentDOM.ownerDocument;
        vY.addEventListener("mousemove", this.move = this.move.bind(this)), vY.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = QY.shiftKey, this.multiple = YY.state.facet(lY.o.allowMultipleSelections) && function(YY, QY) {
          let bY = YY.state.facet(wQ);
          return bY.length ? bY[0](QY) : mY.mac ? QY.metaKey : QY.ctrlKey
        }(YY, QY), this.dragging = !(! function(YY, QY) {
          let {
            main: bY
          } = YY.state.selection;
          if (bY.empty) return !1;
          let lY = EY(YY.root);
          if (!lY || 0 == lY.rangeCount) return !0;
          let HY = lY.getRangeAt(0).getClientRects();
          for (let vY = 0; vY < HY.length; vY++) {
            let YY = HY[vY];
            if (YY.left <= QY.clientX && YY.right >= QY.clientX && YY.top <= QY.clientY && YY.bottom >= QY.clientY) return !0
          }
          return !1
        }(YY, QY) || 1 != jl(QY)) && null
      }
      start(YY) {
        !1 === this.dragging && this.select(YY)
      }
      move(YY) {
        if (0 == YY.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (QY = this.startEvent, bY = YY, Math.max(Math.abs(QY.clientX - bY.clientX), Math.abs(QY.clientY - bY.clientY)) < 10)) return;
        var QY, bY;
        this.select(this.lastEvent = YY);
        let lY = 0,
          HY = 0,
          vY = 0,
          qY = 0,
          BY = this.view.win.innerWidth,
          VY = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: vY,
          right: BY
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: qY,
          bottom: VY
        } = this.scrollParents.y.getBoundingClientRect());
        let yY = Bb(this.view);
        YY.clientX - yY.left <= vY + 6 ? lY = -ol(vY - YY.clientX) : YY.clientX + yY.right >= BY - 6 && (lY = ol(YY.clientX - BY)), YY.clientY - yY.top <= qY + 6 ? HY = -ol(qY - YY.clientY) : YY.clientY + yY.bottom >= VY - 6 && (HY = ol(YY.clientY - VY)), this.setScrollSpeed(lY, HY)
      }
      up(YY) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || YY.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let YY = this.view.contentDOM.ownerDocument;
        YY.removeEventListener("mousemove", this.move), YY.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(YY, QY) {
        this.scrollSpeed = {
          x: YY,
          y: QY
        }, YY || QY ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: YY,
          y: QY
        } = this.scrollSpeed;
        YY && this.scrollParents.x && (this.scrollParents.x.scrollLeft += YY, YY = 0), QY && this.scrollParents.y && (this.scrollParents.y.scrollTop += QY, QY = 0), (YY || QY) && this.view.win.scrollBy(YY, QY), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(YY) {
        let {
          view: QY
        } = this, bY = Mb(this.atoms, this.style.get(YY, this.extend, this.multiple));
        !this.mustSelect && bY.eq(QY.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: bY,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(YY) {
        YY.transactions.some((YY => YY.isUserEvent("input.type"))) ? this.destroy() : this.style.update(YY) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const xl = Object.create(null),
      Kl = Object.create(null),
      el = mY.ie && mY.ie_version < 15 || mY.ios && mY.webkit_version < 604;

    function Dl(YY, QY, bY) {
      for (let lY of YY.facet(QY)) bY = lY(bY, YY);
      return bY
    }

    function Gl(YY, QY) {
      QY = Dl(YY.state, WQ, QY);
      let bY, {
          state: HY
        } = YY,
        vY = 1,
        qY = HY.toText(QY),
        BY = qY.lines == HY.selection.TZ.length;
      if (null != hl && HY.selection.TZ.every((YY => YY.empty)) && hl == qY.toString()) {
        let YY = -1;
        bY = HY.changeByRange((bY => {
          let VY = HY.doc.lineAt(bY.from);
          if (VY.from == YY) return {
            range: bY
          };
          YY = VY.from;
          let yY = HY.toText((BY ? qY.line(vY++).text : QY) + HY.lineBreak);
          return {
            changes: {
              from: VY.from,
              insert: yY
            },
            range: lY.k.cursor(bY.from + yY.length)
          }
        }))
      } else bY = BY ? HY.changeByRange((YY => {
        let QY = qY.line(vY++);
        return {
          changes: {
            from: YY.from,
            to: YY.to,
            insert: QY.text
          },
          range: lY.k.cursor(YY.from + QY.length)
        }
      })) : HY.replaceSelection(qY);
      YY.dispatch(bY, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Al(YY, QY, bY, HY) {
      if (1 == HY) return lY.k.cursor(QY, bY);
      if (2 == HY) return function(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          HY = YY.charCategorizer(QY),
          vY = YY.doc.lineAt(QY),
          qY = QY - vY.from;
        if (0 == vY.length) return lY.k.cursor(QY);
        0 == qY ? bY = 1 : qY == vY.length && (bY = -1);
        let BY = qY,
          VY = qY;
        bY < 0 ? BY = (0, lY.X)(vY.text, qY, !1) : VY = (0, lY.X)(vY.text, qY);
        let yY = HY(vY.text.slice(BY, VY));
        for (; BY > 0;) {
          let YY = (0, lY.X)(vY.text, BY, !1);
          if (HY(vY.text.slice(YY, BY)) != yY) break;
          BY = YY
        }
        for (; VY < vY.length;) {
          let YY = (0, lY.X)(vY.text, VY);
          if (HY(vY.text.slice(VY, YY)) != yY) break;
          VY = YY
        }
        return lY.k.range(BY + vY.from, VY + vY.from)
      }(YY.state, QY, bY);
      {
        let HY = YY.docView.lineAt(QY, bY),
          vY = YY.state.doc.lineAt(HY ? HY.posAtEnd : QY),
          qY = HY ? HY.posAtStart : vY.from,
          BY = HY ? HY.posAtEnd : vY.to;
        return BY < YY.state.doc.length && BY == vY.to && BY++, lY.k.range(qY, BY)
      }
    }
    Kl.scroll = YY => {
      YY.inputState.lastScrollTop = YY.scrollDOM.scrollTop, YY.inputState.lastScrollLeft = YY.scrollDOM.scrollLeft
    }, Kl.wheel = Kl.mousewheel = YY => {
      YY.inputState.lastWheelEvent = Date.now()
    }, xl.keydown = (YY, QY) => (YY.inputState.setSelectionOrigin("select"), 27 == QY.keyCode && 0 != YY.inputState.tabFocusMode && (YY.inputState.tabFocusMode = Date.now() + 2e3), !1), Kl.touchstart = (YY, QY) => {
      let bY = YY.inputState,
        lY = QY.targetTouches[0];
      bY.lastTouchTime = Date.now(), lY && (bY.lastTouchX = lY.clientX, bY.lastTouchY = lY.clientY), bY.setSelectionOrigin("select.pointer")
    }, Kl.touchmove = YY => {
      YY.inputState.setSelectionOrigin("select.pointer")
    }, xl.mousedown = (YY, QY) => {
      if (YY.observer.flush(), YY.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let bY = null;
      for (let lY of YY.state.facet(gQ))
        if (bY = lY(YY, QY), bY) break;
      if (bY || 0 != QY.button || (bY = function(YY, QY) {
          let bY = YY.posAndSideAtCoords({
              x: QY.clientX,
              y: QY.clientY
            }, !1),
            HY = jl(QY),
            vY = YY.state.selection;
          return {
            update(YY) {
              YY.docChanged && (bY.pos = YY.changes.mapPos(bY.pos), vY = vY.map(YY.changes))
            },
            get(QY, qY, BY) {
              let VY, yY = YY.posAndSideAtCoords({
                  x: QY.clientX,
                  y: QY.clientY
                }, !1),
                pY = Al(YY, yY.pos, yY.assoc, HY);
              if (bY.pos != yY.pos && !qY) {
                let QY = Al(YY, bY.pos, bY.assoc, HY),
                  vY = Math.min(QY.from, pY.from),
                  qY = Math.max(QY.to, pY.to);
                pY = vY < pY.from ? lY.k.range(vY, qY, pY.assoc) : lY.k.range(qY, vY, pY.assoc)
              }
              return qY ? vY.replaceRange(vY.main.extend(pY.from, pY.to, pY.assoc)) : BY && 1 == HY && vY.TZ.length > 1 && (VY = function(YY, QY) {
                for (let bY = 0; bY < YY.TZ.length; bY++) {
                  let {
                    from: HY,
                    to: vY
                  } = YY.TZ[bY];
                  if (HY <= QY && vY >= QY) return lY.k.create(YY.TZ.slice(0, bY).concat(YY.TZ.slice(bY + 1)), YY.mainIndex == bY ? 0 : YY.mainIndex - (YY.mainIndex > bY ? 1 : 0))
                }
                return null
              }(vY, yY.pos)) ? VY : BY ? vY.addRange(pY) : lY.k.create([pY])
            }
          }
        }(YY, QY)), bY) {
        let lY = !YY.hasFocus;
        YY.inputState.startMouseSelection(new Fl(YY, QY, bY, lY)), lY && YY.observer.ignore((() => {
          bQ(YY.contentDOM);
          let QY = YY.root.activeElement;
          QY && !QY.contains(YY.contentDOM) && QY.blur()
        }));
        let HY = YY.inputState.mouseSelection;
        if (HY) return HY.start(QY), !1 === HY.dragging
      } else YY.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Ll = mY.ie && mY.ie_version <= 11;
    let ml = null,
      Pl = 0,
      rl = 0;

    function jl(YY) {
      if (!Ll) return YY.detail;
      let QY = ml,
        bY = rl;
      return ml = YY, rl = Date.now(), Pl = !QY || bY > Date.now() - 400 && Math.abs(QY.clientX - YY.clientX) < 2 && Math.abs(QY.clientY - YY.clientY) < 2 ? (Pl + 1) % 3 : 1
    }

    function cl(YY, QY, bY, lY) {
      if (!(bY = Dl(YY.state, WQ, bY))) return;
      let HY = YY.posAtCoords({
          x: QY.clientX,
          y: QY.clientY
        }, !1),
        {
          draggedContent: vY
        } = YY.inputState,
        qY = lY && vY && function(YY, QY) {
          let bY = YY.state.facet(dQ);
          return bY.length ? bY[0](QY) : mY.mac ? !QY.altKey : !QY.ctrlKey
        }(YY, QY) ? {
          from: vY.from,
          to: vY.to
        } : null,
        BY = {
          from: HY,
          insert: bY
        },
        VY = YY.state.changes(qY ? [qY, BY] : BY);
      YY.focus(), YY.dispatch({
        changes: VY,
        selection: {
          anchor: VY.mapPos(HY, -1),
          head: VY.mapPos(HY, 1)
        },
        userEvent: qY ? "move.drop" : "input.drop"
      }), YY.inputState.draggedContent = null
    }
    xl.dragstart = (YY, QY) => {
      let {
        selection: {
          main: bY
        }
      } = YY.state;
      if (QY.target.draggable) {
        let HY = YY.docView.tile.nearest(QY.target);
        if (HY && HY.isWidget()) {
          let YY = HY.posAtStart,
            QY = YY + HY.length;
          (YY >= bY.to || QY <= bY.from) && (bY = lY.k.range(YY, QY))
        }
      }
      let {
        inputState: HY
      } = YY;
      return HY.mouseSelection && (HY.mouseSelection.dragging = !0), HY.draggedContent = bY, QY.dataTransfer && (QY.dataTransfer.setData("Text", Dl(YY.state, tQ, YY.state.sliceDoc(bY.from, bY.to))), QY.dataTransfer.effectAllowed = "copyMove"), !1
    }, xl.dragend = YY => (YY.inputState.draggedContent = null, !1), xl.drop = (YY, QY) => {
      if (!QY.dataTransfer) return !1;
      if (YY.state.readOnly) return !0;
      let bY = QY.dataTransfer.files;
      if (bY && bY.length) {
        let lY = Array(bY.length),
          HY = 0,
          vY = () => {
            ++HY == bY.length && cl(YY, QY, lY.filter((YY => null != YY)).join(YY.state.lineBreak), !1)
          };
        for (let YY = 0; YY < bY.length; YY++) {
          let QY = new FileReader;
          QY.onerror = vY, QY.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(QY.result) || (lY[YY] = QY.result), vY()
          }, QY.readAsText(bY[YY])
        }
        return !0
      } {
        let bY = QY.dataTransfer.getData("Text");
        if (bY) return cl(YY, QY, bY, !0), !0
      }
      return !1
    }, xl.paste = (YY, QY) => {
      if (YY.state.readOnly) return !0;
      YY.observer.flush();
      let bY = el ? null : QY.clipboardData;
      return bY ? (Gl(YY, bY.getData("text/plain") || bY.getData("text/uri-list")), !0) : (function(YY) {
        let QY = YY.dom.parentNode;
        if (!QY) return;
        let bY = QY.appendChild(document.createElement("textarea"));
        bY.style.cssText = "position: fixed; left: -10000px; top: 10px", bY.focus(), setTimeout((() => {
          YY.focus(), bY.remove(), Gl(YY, bY.value)
        }), 50)
      }(YY), !1)
    };
    let hl = null;
    xl.copy = xl.cut = (YY, QY) => {
      if (!NY(YY.contentDOM, YY.observer.selectionRange)) return !1;
      let {
        text: bY,
        TZ: lY,
        linewise: HY
      } = function(YY) {
        let QY = [],
          bY = [],
          lY = !1;
        for (let HY of YY.selection.TZ) HY.empty || (QY.push(YY.sliceDoc(HY.from, HY.to)), bY.push(HY));
        if (!QY.length) {
          let HY = -1;
          for (let {
              from: lY
            }
            of YY.selection.TZ) {
            let vY = YY.doc.lineAt(lY);
            vY.number > HY && (QY.push(vY.text), bY.push({
              from: vY.from,
              to: Math.min(YY.doc.length, vY.to + 1)
            })), HY = vY.number
          }
          lY = !0
        }
        return {
          text: Dl(YY, tQ, QY.join(YY.lineBreak)),
          TZ: bY,
          linewise: lY
        }
      }(YY.state);
      if (!bY && !HY) return !1;
      hl = HY ? bY : null, "cut" != QY.type || YY.state.readOnly || YY.dispatch({
        changes: lY,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let vY = el ? null : QY.clipboardData;
      return vY ? (vY.clearData(), vY.setData("text/plain", bY), !0) : (function(YY, QY) {
        let bY = YY.dom.parentNode;
        if (!bY) return;
        let lY = bY.appendChild(document.createElement("textarea"));
        lY.style.cssText = "position: fixed; left: -10000px; top: 10px", lY.value = QY, lY.focus(), lY.selectionEnd = QY.length, lY.selectionStart = 0, setTimeout((() => {
          lY.remove(), YY.focus()
        }), 50)
      }(YY, bY), !1)
    };
    const wl = lY.d.define();

    function dl(YY, QY) {
      let bY = [];
      for (let lY of YY.facet(OQ)) {
        let HY = lY(YY, QY);
        HY && bY.push(HY)
      }
      return bY.length ? YY.update({
        effects: bY,
        annotations: wl.of(!0)
      }) : null
    }

    function gl(YY) {
      setTimeout((() => {
        let QY = YY.hasFocus;
        if (QY != YY.inputState.notifiedFocused) {
          let bY = dl(YY.state, QY);
          bY ? YY.dispatch(bY) : YY.update([])
        }
      }), 10)
    }
    Kl.focus = YY => {
      YY.inputState.lastFocusTime = Date.now(), YY.scrollDOM.scrollTop || !YY.inputState.lastScrollTop && !YY.inputState.lastScrollLeft || (YY.scrollDOM.scrollTop = YY.inputState.lastScrollTop, YY.scrollDOM.scrollLeft = YY.inputState.lastScrollLeft), gl(YY)
    }, Kl.blur = YY => {
      YY.observer.clearSelectionRange(), gl(YY)
    }, Kl.compositionstart = Kl.compositionupdate = YY => {
      YY.observer.editContext || (null == YY.inputState.compositionFirstChange && (YY.inputState.compositionFirstChange = !0), YY.inputState.composing < 0 && (YY.inputState.composing = 0))
    }, Kl.compositionend = YY => {
      YY.observer.editContext || (YY.inputState.composing = -1, YY.inputState.compositionEndedAt = Date.now(), YY.inputState.compositionPendingKey = !0, YY.inputState.compositionPendingChange = YY.observer.pendingRecords().length > 0, YY.inputState.compositionFirstChange = null, mY.chrome && mY.android ? YY.observer.flushSoon() : YY.inputState.compositionPendingChange ? Promise.resolve().then((() => YY.observer.flush())) : setTimeout((() => {
        YY.inputState.composing < 0 && YY.docView.hasComposition && YY.update([])
      }), 50))
    }, Kl.contextmenu = YY => {
      YY.inputState.lastContextMenu = Date.now()
    }, xl.beforeinput = (YY, QY) => {
      var bY, lY;
      if ("insertText" != QY.inputType && "insertCompositionText" != QY.inputType || (YY.inputState.insertingText = QY.data, YY.inputState.insertingTextAt = Date.now()), "insertReplacementText" == QY.inputType && YY.observer.editContext) {
        let lY = null === (bY = QY.dataTransfer) || void 0 === bY ? void 0 : bY.getData("text/plain"),
          HY = QY.getTargetRanges();
        if (lY && HY.length) {
          let QY = HY[0],
            bY = YY.posAtDOM(QY.startContainer, QY.startOffset),
            vY = YY.posAtDOM(QY.endContainer, QY.endOffset);
          return vl(YY, {
            from: bY,
            to: vY,
            insert: YY.state.toText(lY)
          }, null), !0
        }
      }
      let HY;
      if (mY.chrome && mY.android && (HY = Zl.find((YY => YY.inputType == QY.inputType))) && (YY.observer.delayAndroidKey(HY.key, HY.keyCode), "Backspace" == HY.key || "Delete" == HY.key)) {
        let QY = (null === (lY = window.visualViewport) || void 0 === lY ? void 0 : lY.height) || 0;
        setTimeout((() => {
          var bY;
          ((null === (bY = window.visualViewport) || void 0 === bY ? void 0 : bY.height) || 0) > QY + 10 && YY.hasFocus && (YY.contentDOM.blur(), YY.focus())
        }), 100)
      }
      return mY.ios && "deleteContentForward" == QY.inputType && YY.observer.flushSoon(), mY.safari && "insertText" == QY.inputType && YY.inputState.composing >= 0 && setTimeout((() => Kl.compositionend(YY, QY)), 20), !1
    };
    const zl = new Set;
    const il = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let ul = !1;

    function Ol() {
      ul = !1
    }
    class Wl {
      constructor(YY) {
        this.lineWrapping = YY, this.doc = lY.H.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(YY, QY) {
        let bY = this.doc.lineAt(QY).number - this.doc.lineAt(YY).number + 1;
        return this.lineWrapping && (bY += Math.max(0, Math.ceil((QY - YY - bY * this.lineLength * .5) / this.lineLength))), this.lineHeight * bY
      }
      heightForLine(YY) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((YY - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(YY) {
        return this.doc = YY, this
      }
      mustRefreshForWrapping(YY) {
        return il.indexOf(YY) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(YY) {
        let QY = !1;
        for (let bY = 0; bY < YY.length; bY++) {
          let lY = YY[bY];
          lY < 0 ? bY++ : this.heightSamples[Math.floor(10 * lY)] || (QY = !0, this.heightSamples[Math.floor(10 * lY)] = !0)
        }
        return QY
      }
      refresh(YY, QY, bY, lY, HY, vY) {
        let qY = il.indexOf(YY) > -1,
          BY = Math.abs(QY - this.lineHeight) > .3 || this.lineWrapping != qY || Math.abs(bY - this.charWidth) > .1;
        if (this.lineWrapping = qY, this.lineHeight = QY, this.charWidth = bY, this.textHeight = lY, this.lineLength = HY, BY) {
          this.heightSamples = {};
          for (let YY = 0; YY < vY.length; YY++) {
            let QY = vY[YY];
            QY < 0 ? YY++ : this.heightSamples[Math.floor(10 * QY)] = !0
          }
        }
        return BY
      }
    }
    class tl {
      constructor(YY, QY) {
        this.from = YY, this.heights = QY, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class El {
      constructor(YY, QY, bY, lY, HY) {
        this.from = YY, this.length = QY, this.top = bY, this.height = lY, this._content = HY
      }
      get type() {
        return "number" == typeof this._content ? dY.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof uY ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(YY) {
        let QY = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(YY._content) ? YY._content : [YY]);
        return new El(this.from, this.length + YY.length, this.top, this.height + YY.height, QY)
      }
    }
    var Ul = function(YY) {
      return YY[YY.ByPos = 0] = "ByPos", YY[YY.ByHeight = 1] = "ByHeight", YY[YY.ByPosNoHeight = 2] = "ByPosNoHeight", YY
    }(Ul || (Ul = {}));
    const Nl = .001;
    class Il {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = YY, this.height = QY, this.flags = bY
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(YY) {
        this.flags = (YY ? 2 : 0) | -3 & this.flags
      }
      setHeight(YY) {
        this.height != YY && (Math.abs(this.height - YY) > Nl && (ul = !0), this.height = YY)
      }
      replace(YY, QY, bY) {
        return Il.of(bY)
      }
      decomposeLeft(YY, QY) {
        QY.push(this)
      }
      decomposeRight(YY, QY) {
        QY.push(this)
      }
      applyChanges(YY, QY, bY, lY) {
        let HY = this,
          vY = bY.doc;
        for (let qY = lY.length - 1; qY >= 0; qY--) {
          let {
            fromA: BY,
            toA: VY,
            fromB: yY,
            toB: pY
          } = lY[qY], ZY = HY.lineAt(BY, Ul.ByPosNoHeight, bY.setDoc(QY), 0, 0), fY = ZY.to >= VY ? ZY : HY.lineAt(VY, Ul.ByPosNoHeight, bY, 0, 0);
          for (pY += fY.to - VY, VY = fY.to; qY > 0 && ZY.from <= lY[qY - 1].toA;) BY = lY[qY - 1].fromA, yY = lY[qY - 1].fromB, qY--, BY < ZY.from && (ZY = HY.lineAt(BY, Ul.ByPosNoHeight, bY, 0, 0));
          yY += ZY.from - BY, BY = ZY.from;
          let CY = Sl.build(bY.setDoc(vY), YY, yY, pY);
          HY = sl(HY, HY.replace(BY, VY, CY))
        }
        return HY.updateHeight(bY, 0)
      }
      static empty() {
        return new al(0, 0, 0)
      }
      static of (YY) {
        if (1 == YY.length) return YY[0];
        let QY = 0,
          bY = YY.length,
          lY = 0,
          HY = 0;
        for (;;)
          if (QY == bY)
            if (lY > 2 * HY) {
              let HY = YY[QY - 1];
              HY.break ? YY.splice(--QY, 1, HY.left, null, HY.right) : YY.splice(--QY, 1, HY.left, HY.right), bY += 1 + HY.break, lY -= HY.size
            } else {
              if (!(HY > 2 * lY)) break;
              {
                let QY = YY[bY];
                QY.break ? YY.splice(bY, 1, QY.left, null, QY.right) : YY.splice(bY, 1, QY.left, QY.right), bY += 2 + QY.break, HY -= QY.size
              }
            }
        else if (lY < HY) {
          let bY = YY[QY++];
          bY && (lY += bY.size)
        } else {
          let QY = YY[--bY];
          QY && (HY += QY.size)
        }
        let vY = 0;
        return null == YY[QY - 1] ? (vY = 1, QY--) : null == YY[QY] && (vY = 1, bY++), new Tl(Il.of(YY.slice(0, QY)), vY, Il.of(YY.slice(bY)))
      }
    }

    function sl(YY, QY) {
      return YY == QY ? YY : (YY.constructor != QY.constructor && (ul = !0), QY)
    }
    Il.prototype.size = 1;
    const nl = gY.replace({});
    class Ml extends Il {
      constructor(YY, QY, bY) {
        super(YY, QY), this.deco = bY, this.spaceAbove = 0
      }
      mainBlock(YY, QY) {
        return new El(QY, this.length, YY + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(YY, QY, bY, lY) {
        return this.spaceAbove && YY < bY + this.spaceAbove ? new El(lY, 0, bY, this.spaceAbove, nl) : this.mainBlock(bY, lY)
      }
      lineAt(YY, QY, bY, lY, HY) {
        let vY = this.mainBlock(lY, HY);
        return this.spaceAbove ? this.blockAt(0, bY, lY, HY).join(vY) : vY
      }
      forEachLine(YY, QY, bY, lY, HY, vY) {
        YY <= HY + this.length && QY >= HY && vY(this.lineAt(0, Ul.ByPos, bY, lY, HY))
      }
      setMeasuredHeight(YY) {
        let QY = YY.heights[YY.index++];
        QY < 0 ? (this.spaceAbove = -QY, QY = YY.heights[YY.index++]) : this.spaceAbove = 0, this.setHeight(QY)
      }
      updateHeight(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 3 ? arguments[3] : void 0;
        return bY && bY.from <= QY && bY.more && this.setMeasuredHeight(bY), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class al extends Ml {
      constructor(YY, QY, bY) {
        super(YY, QY, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = bY
      }
      mainBlock(YY, QY) {
        return new El(QY, this.length, YY + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(YY, QY, bY) {
        let lY = bY[0];
        return 1 == bY.length && (lY instanceof al || lY instanceof Xl && 4 & lY.flags) && Math.abs(this.length - lY.length) < 10 ? (lY instanceof Xl ? lY = new al(lY.length, this.height, this.spaceAbove) : lY.height = this.height, this.outdated || (lY.outdated = !1), lY) : Il.of(bY)
      }
      updateHeight(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          lY = arguments.length > 3 ? arguments[3] : void 0;
        return lY && lY.from <= QY && lY.more ? this.setMeasuredHeight(lY) : (bY || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, YY.heightForLine(this.length - this.collapsed)) + this.breaks * YY.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class Xl extends Il {
      constructor(YY) {
        super(YY, 0)
      }
      heightMetrics(YY, QY) {
        let bY, lY = YY.doc.lineAt(QY).number,
          HY = YY.doc.lineAt(QY + this.length).number,
          vY = HY - lY + 1,
          qY = 0;
        if (YY.lineWrapping) {
          let QY = Math.min(this.height, YY.lineHeight * vY);
          bY = QY / vY, this.length > vY + 1 && (qY = (this.height - QY) / (this.length - vY - 1))
        } else bY = this.height / vY;
        return {
          firstLine: lY,
          lastLine: HY,
          perLine: bY,
          perChar: qY
        }
      }
      blockAt(YY, QY, bY, lY) {
        let {
          firstLine: HY,
          lastLine: vY,
          perLine: qY,
          perChar: BY
        } = this.heightMetrics(QY, lY);
        if (QY.lineWrapping) {
          let HY = lY + (YY < QY.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (YY - bY) / this.height)) * this.length)),
            vY = QY.doc.lineAt(HY),
            VY = qY + vY.length * BY,
            yY = Math.max(bY, YY - VY / 2);
          return new El(vY.from, vY.length, yY, VY, 0)
        } {
          let lY = Math.max(0, Math.min(vY - HY, Math.floor((YY - bY) / qY))),
            {
              from: BY,
              length: VY
            } = QY.doc.line(HY + lY);
          return new El(BY, VY, bY + qY * lY, qY, 0)
        }
      }
      lineAt(YY, QY, bY, lY, HY) {
        if (QY == Ul.ByHeight) return this.blockAt(YY, bY, lY, HY);
        if (QY == Ul.ByPosNoHeight) {
          let {
            from: QY,
            to: lY
          } = bY.doc.lineAt(YY);
          return new El(QY, lY - QY, 0, 0, 0)
        }
        let {
          firstLine: vY,
          perLine: qY,
          perChar: BY
        } = this.heightMetrics(bY, HY), VY = bY.doc.lineAt(YY), yY = qY + VY.length * BY, pY = VY.number - vY, ZY = lY + qY * pY + BY * (VY.from - HY - pY);
        return new El(VY.from, VY.length, Math.max(lY, Math.min(ZY, lY + this.height - yY)), yY, 0)
      }
      forEachLine(YY, QY, bY, lY, HY, vY) {
        YY = Math.max(YY, HY), QY = Math.min(QY, HY + this.length);
        let {
          firstLine: qY,
          perLine: BY,
          perChar: VY
        } = this.heightMetrics(bY, HY);
        for (let yY = YY, pY = lY; yY <= QY;) {
          let QY = bY.doc.lineAt(yY);
          if (yY == YY) {
            let bY = QY.number - qY;
            pY += BY * bY + VY * (YY - HY - bY)
          }
          let lY = BY + VY * QY.length;
          vY(new El(QY.from, QY.length, pY, lY, 0)), pY += lY, yY = QY.to + 1
        }
      }
      replace(YY, QY, bY) {
        let lY = this.length - QY;
        if (lY > 0) {
          let YY = bY[bY.length - 1];
          YY instanceof Xl ? bY[bY.length - 1] = new Xl(YY.length + lY) : bY.push(null, new Xl(lY - 1))
        }
        if (YY > 0) {
          let QY = bY[0];
          QY instanceof Xl ? bY[0] = new Xl(YY + QY.length) : bY.unshift(new Xl(YY - 1), null)
        }
        return Il.of(bY)
      }
      decomposeLeft(YY, QY) {
        QY.push(new Xl(YY - 1), null)
      }
      decomposeRight(YY, QY) {
        QY.push(null, new Xl(this.length - YY - 1))
      }
      updateHeight(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          lY = arguments.length > 3 ? arguments[3] : void 0,
          HY = QY + this.length;
        if (lY && lY.from <= QY + this.length && lY.more) {
          let bY = [],
            vY = Math.max(QY, lY.from),
            qY = -1;
          for (lY.from > QY && bY.push(new Xl(lY.from - QY - 1).updateHeight(YY, QY)); vY <= HY && lY.more;) {
            let QY = YY.doc.lineAt(vY).length;
            bY.length && bY.push(null);
            let HY = lY.heights[lY.index++],
              BY = 0;
            HY < 0 && (BY = -HY, HY = lY.heights[lY.index++]), -1 == qY ? qY = HY : Math.abs(HY - qY) >= Nl && (qY = -2);
            let VY = new al(QY, HY, BY);
            VY.outdated = !1, bY.push(VY), vY += QY + 1
          }
          vY <= HY && bY.push(null, new Xl(HY - vY).updateHeight(YY, vY));
          let BY = Il.of(bY);
          return (qY < 0 || Math.abs(BY.height - this.height) >= Nl || Math.abs(qY - this.heightMetrics(YY, QY).perLine) >= Nl) && (ul = !0), sl(this, BY)
        }
        return (bY || this.outdated) && (this.setHeight(YY.heightForGap(QY, QY + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Tl extends Il {
      constructor(YY, QY, bY) {
        super(YY.length + QY + bY.length, YY.height + bY.height, QY | (YY.outdated || bY.outdated ? 2 : 0)), this.left = YY, this.right = bY, this.size = YY.size + bY.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(YY, QY, bY, lY) {
        let HY = bY + this.left.height;
        return YY < HY ? this.left.blockAt(YY, QY, bY, lY) : this.right.blockAt(YY, QY, HY, lY + this.left.length + this.break)
      }
      lineAt(YY, QY, bY, lY, HY) {
        let vY = lY + this.left.height,
          qY = HY + this.left.length + this.break,
          BY = QY == Ul.ByHeight ? YY < vY : YY < qY,
          VY = BY ? this.left.lineAt(YY, QY, bY, lY, HY) : this.right.lineAt(YY, QY, bY, vY, qY);
        if (this.break || (BY ? VY.to < qY : VY.from > qY)) return VY;
        let yY = QY == Ul.ByPosNoHeight ? Ul.ByPosNoHeight : Ul.ByPos;
        return BY ? VY.join(this.right.lineAt(qY, yY, bY, vY, qY)) : this.left.lineAt(qY, yY, bY, lY, HY).join(VY)
      }
      forEachLine(YY, QY, bY, lY, HY, vY) {
        let qY = lY + this.left.height,
          BY = HY + this.left.length + this.break;
        if (this.break) YY < BY && this.left.forEachLine(YY, QY, bY, lY, HY, vY), QY >= BY && this.right.forEachLine(YY, QY, bY, qY, BY, vY);
        else {
          let VY = this.lineAt(BY, Ul.ByPos, bY, lY, HY);
          YY < VY.from && this.left.forEachLine(YY, VY.from - 1, bY, lY, HY, vY), VY.to >= YY && VY.from <= QY && vY(VY), QY > VY.to && this.right.forEachLine(VY.to + 1, QY, bY, qY, BY, vY)
        }
      }
      replace(YY, QY, bY) {
        let lY = this.left.length + this.break;
        if (QY < lY) return this.balanced(this.left.replace(YY, QY, bY), this.right);
        if (YY > this.left.length) return this.balanced(this.left, this.right.replace(YY - lY, QY - lY, bY));
        let HY = [];
        YY > 0 && this.decomposeLeft(YY, HY);
        let vY = HY.length;
        for (let qY of bY) HY.push(qY);
        if (YY > 0 && Rl(HY, vY - 1), QY < this.length) {
          let YY = HY.length;
          this.decomposeRight(QY, HY), Rl(HY, YY)
        }
        return Il.of(HY)
      }
      decomposeLeft(YY, QY) {
        let bY = this.left.length;
        if (YY <= bY) return this.left.decomposeLeft(YY, QY);
        QY.push(this.left), this.break && (bY++, YY >= bY && QY.push(null)), YY > bY && this.right.decomposeLeft(YY - bY, QY)
      }
      decomposeRight(YY, QY) {
        let bY = this.left.length,
          lY = bY + this.break;
        if (YY >= lY) return this.right.decomposeRight(YY - lY, QY);
        YY < bY && this.left.decomposeRight(YY, QY), this.break && YY < lY && QY.push(null), QY.push(this.right)
      }
      balanced(YY, QY) {
        return YY.size > 2 * QY.size || QY.size > 2 * YY.size ? Il.of(this.break ? [YY, null, QY] : [YY, QY]) : (this.left = sl(this.left, YY), this.right = sl(this.right, QY), this.setHeight(YY.height + QY.height), this.outdated = YY.outdated || QY.outdated, this.size = YY.size + QY.size, this.length = YY.length + this.break+QY.length, this)
      }
      updateHeight(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          lY = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: HY,
            right: vY
          } = this,
          qY = QY + HY.length + this.break,
          BY = null;
        return lY && lY.from <= QY + HY.length && lY.more ? BY = HY = HY.updateHeight(YY, QY, bY, lY) : HY.updateHeight(YY, QY, bY), lY && lY.from <= qY + vY.length && lY.more ? BY = vY = vY.updateHeight(YY, qY, bY, lY) : vY.updateHeight(YY, qY, bY), BY ? this.balanced(HY, vY) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Rl(YY, QY) {
      let bY, lY;
      null == YY[QY] && (bY = YY[QY - 1]) instanceof Xl && (lY = YY[QY + 1]) instanceof Xl && YY.splice(QY - 1, 3, new Xl(bY.length + 1 + lY.length))
    }
    class Sl {
      constructor(YY, QY) {
        this.pos = YY, this.oracle = QY, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = YY
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(YY, QY) {
        if (this.lineStart > -1) {
          let YY = Math.min(QY, this.lineEnd),
            bY = this.nodes[this.nodes.length - 1];
          bY instanceof al ? bY.length += YY - this.pos : (YY > this.pos || !this.isCovered) && this.nodes.push(new al(YY - this.pos, -1, 0)), this.writtenTo = YY, QY > YY && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = QY
      }
      point(YY, QY, bY) {
        if (YY < QY || bY.heightRelevant) {
          let lY = bY.widget ? bY.widget.estimatedHeight : 0,
            HY = bY.widget ? bY.widget.lineBreaks : 0;
          lY < 0 && (lY = this.oracle.lineHeight);
          let vY = QY - YY;
          bY.block ? this.nHY(new Ml(vY, lY, bY)) : (vY || HY || lY >= 5) && this.addLineDeco(lY, HY, vY)
        } else QY > YY && this.span(YY, QY);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: YY,
          to: QY
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = YY, this.lineEnd = QY, this.writtenTo < YY && ((this.writtenTo < YY - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, YY - 1)), this.nodes.push(null)), this.pos > YY && this.nodes.push(new al(this.pos - YY, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(YY, QY) {
        let bY = new Xl(QY - YY);
        return this.oracle.doc.lineAt(YY).to == QY && (bY.flags |= 4), bY
      }
      ensureLine() {
        this.enterLine();
        let YY = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (YY instanceof al) return YY;
        let QY = new al(0, -1, 0);
        return this.nodes.push(QY), QY
      }
      nHY(YY) {
        this.enterLine();
        let QY = YY.deco;
        QY && QY.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(YY), this.writtenTo = this.pos = this.pos + YY.length, QY && QY.endSide > 0 && (this.covering = YY)
      }
      addLineDeco(YY, QY, bY) {
        let lY = this.ensureLine();
        lY.length += bY, lY.collapsed += bY, lY.widgetHeight = Math.max(lY.widgetHeight, YY), lY.breaks += QY, this.writtenTo = this.pos = this.pos + bY
      }
      finish(YY) {
        let QY = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || QY instanceof al || this.isCovered ? (this.writtenTo < this.pos || null == QY) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new al(0, -1, 0));
        let bY = YY;
        for (let lY of this.nodes) lY instanceof al && lY.updateHeight(this.oracle, bY), bY += lY ? lY.length : 1;
        return this.nodes
      }
      static build(YY, QY, bY, HY) {
        let vY = new Sl(bY, YY);
        return lY.z.spans(QY, bY, HY, vY, 0), vY.finish(bY)
      }
    }
    class Jl {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(YY, QY, bY, lY) {
        (YY < QY || bY && bY.heightRelevant || lY && lY.heightRelevant) && WY(YY, QY, this.changes, 5)
      }
    }

    function kl(YY, QY) {
      let bY = YY.getBoundingClientRect(),
        lY = YY.ownerDocument,
        HY = lY.defaultView || window,
        vY = Math.max(0, bY.left),
        qY = Math.min(HY.innerWidth, bY.right),
        BY = Math.max(0, bY.top),
        VY = Math.min(HY.innerHeight, bY.bottom);
      for (let yY = YY.parentNode; yY && yY != lY.body;)
        if (1 == yY.nodeType) {
          let QY = yY,
            bY = window.getComputedStyle(QY);
          if ((QY.scrollHeight > QY.clientHeight || QY.scrollWidth > QY.clientWidth) && "visible" != bY.overflow) {
            let bY = QY.getBoundingClientRect();
            vY = Math.max(vY, bY.left), qY = Math.min(qY, bY.right), BY = Math.max(BY, bY.top), VY = Math.min(yY == YY.parentNode ? HY.innerHeight : VY, bY.bottom)
          }
          yY = "absolute" == bY.position || "fixed" == bY.position ? QY.offsetParent : QY.parentNode
        } else {
          if (11 != yY.nodeType) break;
          yY = yY.host
        } return {
        left: vY - bY.left,
        right: Math.max(vY, qY) - bY.left,
        top: BY - (bY.top + QY),
        bottom: Math.max(BY, VY) - (bY.top + QY)
      }
    }

    function YH(YY, QY) {
      let bY = YY.getBoundingClientRect();
      return {
        left: 0,
        right: bY.right - bY.left,
        top: QY,
        bottom: bY.bottom - (bY.top + QY)
      }
    }
    class QH {
      constructor(YY, QY, bY, lY) {
        this.from = YY, this.to = QY, this.size = bY, this.displaySize = lY
      }
      static same(YY, QY) {
        if (YY.length != QY.length) return !1;
        for (let bY = 0; bY < YY.length; bY++) {
          let lY = YY[bY],
            HY = QY[bY];
          if (lY.from != HY.from || lY.to != HY.to || lY.size != HY.size) return !1
        }
        return !0
      }
      draw(YY, QY) {
        return gY.replace({
          widget: new bH(this.displaySize * (QY ? YY.scaleY : YY.scaleX), QY)
        }).range(this.from, this.to)
      }
    }
    class bH extends wY {
      constructor(YY, QY) {
        super(), this.size = YY, this.vertical = QY
      }
      eq(YY) {
        return YY.size == this.size && YY.vertical == this.vertical
      }
      toDOM() {
        let YY = document.createElement("div");
        return this.vertical ? YY.style.height = this.size + "px" : (YY.style.width = this.size + "px", YY.style.height = "2px", YY.style.display = "inline-block"), YY
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class lH {
      constructor(YY, QY) {
        this.view = YY, this.state = QY, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = BH, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = yQ.LTR, this.sHY = [], this.mustEnforceCursorAssoc = !1;
        let bY = QY.facet(kQ).some((YY => "function" != typeof YY && "cm-lineWrapping" == YY.class));
        this.heightOracle = new Wl(bY), this.stateDeco = VH(QY), this.heightMap = Il.empty().applyChanges(this.stateDeco, lY.H.empty, this.heightOracle.setDoc(QY.doc), [new yb(0, 0, 0, QY.doc.length)]);
        for (let lY = 0; lY < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); lY++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = gY.set(this.lineGaps.map((YY => YY.draw(this, !1)))), this.scrollParent = YY.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let YY = [this.viewport],
          {
            main: QY
          } = this.state.selection;
        for (let bY = 0; bY <= 1; bY++) {
          let lY = bY ? QY.head : QY.anchor;
          if (!YY.some((YY => {
              let {
                from: QY,
                to: bY
              } = YY;
              return lY >= QY && lY <= bY
            }))) {
            let {
              from: QY,
              to: bY
            } = this.lineBlockAt(lY);
            YY.push(new HH(QY, bY))
          }
        }
        return this.viewports = YY.sort(((YY, QY) => YY.from - QY.from)), this.updateScaler()
      }
      updateScaler() {
        let YY = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? BH : new yH(this.heightOracle, this.heightMap, this.viewports), YY.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (YY => {
          this.viewportLines.push(pH(YY, this.scaler))
        }))
      }
      update(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = YY.state;
        let bY = this.stateDeco;
        this.stateDeco = VH(this.state);
        let HY = YY.changedRanges,
          vY = yb.extendWithRanges(HY, function(YY, QY, bY) {
            let HY = new Jl;
            return lY.z.compare(YY, QY, bY, HY, 0), HY.changes
          }(bY, this.stateDeco, YY ? YY.changes : lY.ChangeSet.empty(this.state.doc.length))),
          qY = this.heightMap.height,
          BY = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Ol(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, YY.startState.doc, this.heightOracle.setDoc(this.state.doc), vY), (this.heightMap.height != qY || ul) && (YY.flags |= 2), BY ? (this.scrollAnchorPos = YY.changes.mapPos(BY.from, -1), this.scrollAnchorHeight = BY.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = qY);
        let VY = vY.length ? this.mapViewport(this.viewport, YY.changes) : this.viewport;
        (QY && (QY.range.head < VY.from || QY.range.head > VY.to) || !this.viewportIsAppropriate(VY)) && (VY = this.getViewport(0, QY));
        let yY = VY.from != this.viewport.from || VY.to != this.viewport.to;
        this.viewport = VY, YY.flags |= this.updateForViewport(), (yY || !YY.changes.empty || 2 & YY.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, YY.changes))), YY.flags |= this.computeVisibleRanges(YY.changes), QY && (this.scrollTarget = QY), !this.mustEnforceCursorAssoc && (YY.selectionSet || YY.focusChanged) && YY.view.lineWrapping && YY.state.selection.main.empty && YY.state.selection.main.assoc && !YY.state.facet(UQ) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: YY
        } = this, QY = YY.contentDOM, bY = window.getComputedStyle(QY), HY = this.heightOracle, vY = bY.whiteSpace;
        this.defaultTextDirection = "rtl" == bY.direction ? yQ.RTL : yQ.LTR;
        let qY = this.heightOracle.mustRefreshForWrapping(vY) || "refresh" === this.mustMeasureContent,
          BY = QY.getBoundingClientRect(),
          VY = qY || this.mustMeasureContent || this.contentDOMHeight != BY.height;
        this.contentDOMHeight = BY.height, this.mustMeasureContent = !1;
        let yY = 0,
          pY = 0;
        if (BY.width && BY.height) {
          let {
            scaleX: YY,
            scaleY: bY
          } = SY(QY, BY);
          (YY > .005 && Math.abs(this.scaleX - YY) > .005 || bY > .005 && Math.abs(this.scaleY - bY) > .005) && (this.scaleX = YY, this.scaleY = bY, yY |= 16, qY = VY = !0)
        }
        let ZY = (parseInt(bY.paddingTop) || 0) * this.scaleY,
          fY = (parseInt(bY.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == ZY && this.paddingBottom == fY || (this.paddingTop = ZY, this.paddingBottom = fY, yY |= 18), this.editorWidth != YY.scrollDOM.clientWidth && (HY.lineWrapping && (VY = !0), this.editorWidth = YY.scrollDOM.clientWidth, yY |= 16);
        let CY = JY(this.view.contentDOM, !1).y;
        CY != this.scrollParent && (this.scrollParent = CY, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let oY = this.getScrollOffset();
        this.scrollOffset != oY && (this.scrollAnchorHeight = -1, this.scrollOffset = oY), this.scrolledToBottom = vQ(this.scrollParent || YY.win);
        let FY = (this.printing ? YH : kl)(QY, this.paddingTop),
          xY = FY.top - this.pixelViewport.top,
          KY = FY.bottom - this.pixelViewport.bottom;
        this.pixelViewport = FY;
        let eY = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (eY != this.inView && (this.inView = eY, eY && (VY = !0)), !this.inView && !this.scrollTarget && ! function(YY) {
            let QY = YY.getBoundingClientRect(),
              bY = YY.ownerDocument.defaultView || window;
            return QY.left < bY.innerWidth && QY.right > 0 && QY.top < bY.innerHeight && QY.bottom > 0
          }(YY.dom)) return 0;
        let DY = BY.width;
        if (this.contentDOMWidth == DY && this.editorHeight == YY.scrollDOM.clientHeight || (this.contentDOMWidth = BY.width, this.editorHeight = YY.scrollDOM.clientHeight, yY |= 16), VY) {
          let QY = YY.docView.measureVisibleLineHeights(this.viewport);
          if (HY.mustRefreshForHeights(QY) && (qY = !0), qY || HY.lineWrapping && Math.abs(DY - this.contentDOMWidth) > HY.charWidth) {
            let {
              lineHeight: bY,
              charWidth: lY,
              textHeight: BY
            } = YY.docView.measureTextSize();
            qY = bY > 0 && HY.refresh(vY, bY, lY, BY, Math.max(5, DY / lY), QY), qY && (YY.docView.minWidth = 0, yY |= 16)
          }
          xY > 0 && KY > 0 ? pY = Math.max(xY, KY) : xY < 0 && KY < 0 && (pY = Math.min(xY, KY)), Ol();
          for (let bY of this.viewports) {
            let vY = bY.from == this.viewport.from ? QY : YY.docView.measureVisibleLineHeights(bY);
            this.heightMap = (qY ? Il.empty().applyChanges(this.stateDeco, lY.H.empty, this.heightOracle, [new yb(0, 0, 0, YY.state.doc.length)]) : this.heightMap).updateHeight(HY, 0, qY, new tl(bY.from, vY))
          }
          ul && (yY |= 2)
        }
        let GY = !this.viewportIsAppropriate(this.viewport, pY) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return GY && (2 & yY && (yY |= this.updateScaler()), this.viewport = this.getViewport(pY, this.scrollTarget), yY |= this.updateForViewport()), (2 & yY || GY) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(qY ? [] : this.lineGaps, YY)), yY |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, YY.docView.enforceCursorAssoc()), yY
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(YY, QY) {
        let bY = .5 - Math.max(-.5, Math.min(.5, YY / 1e3 / 2)),
          lY = this.heightMap,
          HY = this.heightOracle,
          {
            visibleTop: vY,
            visibleBottom: qY
          } = this,
          BY = new HH(lY.lineAt(vY - 1e3 * bY, Ul.ByHeight, HY, 0, 0).from, lY.lineAt(qY + 1e3 * (1 - bY), Ul.ByHeight, HY, 0, 0).to);
        if (QY) {
          let {
            head: YY
          } = QY.range;
          if (YY < BY.from || YY > BY.to) {
            let bY, vY = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              qY = lY.lineAt(YY, Ul.ByPos, HY, 0, 0);
            bY = "center" == QY.y ? (qY.top + qY.bottom) / 2 - vY / 2 : "start" == QY.y || "nearest" == QY.y && YY < BY.from ? qY.top : qY.bottom - vY, BY = new HH(lY.lineAt(bY - 500, Ul.ByHeight, HY, 0, 0).from, lY.lineAt(bY + vY + 500, Ul.ByHeight, HY, 0, 0).to)
          }
        }
        return BY
      }
      mapViewport(YY, QY) {
        let bY = QY.mapPos(YY.from, -1),
          lY = QY.mapPos(YY.to, 1);
        return new HH(this.heightMap.lineAt(bY, Ul.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(lY, Ul.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(YY) {
        let {
          from: QY,
          to: bY
        } = YY, lY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: HY
        } = this.heightMap.lineAt(QY, Ul.ByPos, this.heightOracle, 0, 0), {
          bottom: vY
        } = this.heightMap.lineAt(bY, Ul.ByPos, this.heightOracle, 0, 0), {
          visibleTop: qY,
          visibleBottom: BY
        } = this;
        return (0 == QY || HY <= qY - Math.max(10, Math.min(-lY, 250))) && (bY == this.state.doc.length || vY >= BY + Math.max(10, Math.min(lY, 250))) && HY > qY - 2e3 && vY < BY + 2e3
      }
      mapLineGaps(YY, QY) {
        if (!YY.length || QY.empty) return YY;
        let bY = [];
        for (let lY of YY) QY.touchesRange(lY.from, lY.to) || bY.push(new QH(QY.mapPos(lY.from), QY.mapPos(lY.to), lY.size, lY.displaySize));
        return bY
      }
      ensureLineGaps(YY, QY) {
        let bY = this.heightOracle.lineWrapping,
          HY = bY ? 1e4 : 2e3,
          vY = HY >> 1,
          qY = HY << 1;
        if (this.defaultTextDirection != yQ.LTR && !bY) return [];
        let BY = [],
          VY = (HY, qY, yY, pY) => {
            if (qY - HY < vY) return;
            let ZY = this.state.selection.main,
              fY = [ZY.from];
            ZY.empty || fY.push(ZY.to);
            for (let YY of fY)
              if (YY > HY && YY < qY) return VY(HY, YY - 10, yY, pY), void VY(YY + 10, qY, yY, pY);
            let CY = function(YY, QY) {
              for (let bY of YY)
                if (QY(bY)) return bY;
              return
            }(YY, (YY => YY.from >= yY.from && YY.to <= yY.to && Math.abs(YY.from - HY) < vY && Math.abs(YY.to - qY) < vY && !fY.some((QY => YY.from < QY && YY.to > QY))));
            if (!CY) {
              if (qY < yY.to && QY && bY && QY.sHY.some((YY => YY.from <= qY && YY.to >= qY))) {
                let YY = QY.moveToLineBoundary(lY.k.cursor(qY), !1, !0).head;
                YY > HY && (qY = YY)
              }
              let YY = this.gapSize(yY, HY, qY, pY);
              CY = new QH(HY, qY, YY, bY || YY < 2e6 ? YY : 2e6)
            }
            BY.push(CY)
          },
          yY = QY => {
            if (QY.length < qY || QY.type != dY.Text) return;
            let vY = function(YY, QY, bY) {
              let HY = [],
                vY = YY,
                qY = 0;
              lY.z.spans(bY, YY, QY, {
                span() {},
                point(YY, QY) {
                  YY > vY && (HY.push({
                    from: vY,
                    to: YY
                  }), qY += YY - vY), vY = QY
                }
              }, 20), vY < QY && (HY.push({
                from: vY,
                to: QY
              }), qY += QY - vY);
              return {
                total: qY,
                TZ: HY
              }
            }(QY.from, QY.to, this.stateDeco);
            if (vY.total < qY) return;
            let BY, yY, pY = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (bY) {
              let YY, bY, lY = HY / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != pY) {
                let HY = qH(vY, pY),
                  qY = ((this.visibleBottom - this.visibleTop) / 2 + lY) / QY.height;
                YY = HY - qY, bY = HY + qY
              } else YY = (this.visibleTop - QY.top - lY) / QY.height, bY = (this.visibleBottom - QY.top + lY) / QY.height;
              BY = vH(vY, YY), yY = vH(vY, bY)
            } else {
              let bY = vY.total * this.heightOracle.charWidth,
                lY = HY * this.heightOracle.charWidth,
                qY = 0;
              if (bY > 2e6)
                for (let HY of YY) HY.from >= QY.from && HY.from < QY.to && HY.size != HY.displaySize && HY.from * this.heightOracle.charWidth + qY < this.pixelViewport.left && (qY = HY.size - HY.displaySize);
              let VY, ZY, fY = this.pixelViewport.left + qY,
                CY = this.pixelViewport.right + qY;
              if (null != pY) {
                let YY = qH(vY, pY),
                  QY = ((CY - fY) / 2 + lY) / bY;
                VY = YY - QY, ZY = YY + QY
              } else VY = (fY - lY) / bY, ZY = (CY + lY) / bY;
              BY = vH(vY, VY), yY = vH(vY, ZY)
            }
            BY > QY.from && VY(QY.from, BY, QY, vY), yY < QY.to && VY(yY, QY.to, QY, vY)
          };
        for (let lY of this.viewportLines) Array.isArray(lY.type) ? lY.type.forEach(yY) : yY(lY);
        return BY
      }
      gapSize(YY, QY, bY, lY) {
        let HY = qH(lY, bY) - qH(lY, QY);
        return this.heightOracle.lineWrapping ? YY.height * HY : lY.total * this.heightOracle.charWidth * HY
      }
      updateLineGaps(YY) {
        QH.same(YY, this.lineGaps) || (this.lineGaps = YY, this.lineGapDeco = gY.set(YY.map((YY => YY.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(YY) {
        let QY = this.stateDeco;
        this.lineGaps.length && (QY = QY.concat(this.lineGapDeco));
        let bY = [];
        lY.z.spans(QY, this.viewport.from, this.viewport.to, {
          span(YY, QY) {
            bY.push({
              from: YY,
              to: QY
            })
          },
          point() {}
        }, 20);
        let HY = 0;
        if (bY.length != this.sHY.length) HY = 12;
        else
          for (let lY = 0; lY < bY.length && !(8 & HY); lY++) {
            let QY = this.sHY[lY],
              vY = bY[lY];
            QY.from == vY.from && QY.to == vY.to || (HY |= 4, YY && YY.mapPos(QY.from, -1) == vY.from && YY.mapPos(QY.to, 1) == vY.to || (HY |= 8))
          }
        return this.sHY = bY, HY
      }
      lineBlockAt(YY) {
        return YY >= this.viewport.from && YY <= this.viewport.to && this.viewportLines.find((QY => QY.from <= YY && QY.to >= YY)) || pH(this.heightMap.lineAt(YY, Ul.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(YY) {
        return YY >= this.viewportLines[0].top && YY <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((QY => QY.top <= YY && QY.bottom >= YY)) || pH(this.heightMap.lineAt(this.scaler.fromDOM(YY), Ul.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(YY) {
        let QY = this.lineBlockAtHeight(YY + 8);
        return QY.from >= this.viewport.from || this.viewportLines[0].top - YY > 200 ? QY : this.viewportLines[0]
      }
      elementAtHeight(YY) {
        return pH(this.heightMap.blockAt(this.scaler.fromDOM(YY), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class HH {
      constructor(YY, QY) {
        this.from = YY, this.to = QY
      }
    }

    function vH(YY, QY) {
      let {
        total: bY,
        TZ: lY
      } = YY;
      if (QY <= 0) return lY[0].from;
      if (QY >= 1) return lY[lY.length - 1].to;
      let HY = Math.floor(bY * QY);
      for (let vY = 0;; vY++) {
        let {
          from: YY,
          to: QY
        } = lY[vY], bY = QY - YY;
        if (HY <= bY) return YY + HY;
        HY -= bY
      }
    }

    function qH(YY, QY) {
      let bY = 0;
      for (let {
          from: lY,
          to: HY
        }
        of YY.TZ) {
        if (QY <= HY) {
          bY += QY - lY;
          break
        }
        bY += HY - lY
      }
      return bY / YY.total
    }
    const BH = {
      toDOM: YY => YY,
      fromDOM: YY => YY,
      scale: 1,
      eq(YY) {
        return YY == this
      }
    };

    function VH(YY) {
      let QY = YY.facet(Yb).filter((YY => "function" != typeof YY)),
        bY = YY.facet(bb).filter((YY => "function" != typeof YY));
      return bY.length && QY.push(lY.z.join(bY)), QY
    }
    class yH {
      constructor(YY, QY, bY) {
        let lY = 0,
          HY = 0,
          vY = 0;
        this.viewports = bY.map((bY => {
          let {
            from: HY,
            to: vY
          } = bY, qY = QY.lineAt(HY, Ul.ByPos, YY, 0, 0).top, BY = QY.lineAt(vY, Ul.ByPos, YY, 0, 0).bottom;
          return lY += BY - qY, {
            from: HY,
            to: vY,
            top: qY,
            bottom: BY,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - lY) / (QY.height - lY);
        for (let qY of this.viewports) qY.domTop = vY + (qY.top - HY) * this.scale, vY = qY.domBottom = qY.domTop + (qY.bottom - qY.top), HY = qY.bottom
      }
      toDOM(YY) {
        for (let QY = 0, bY = 0, lY = 0;; QY++) {
          let HY = QY < this.viewports.length ? this.viewports[QY] : null;
          if (!HY || YY < HY.top) return lY + (YY - bY) * this.scale;
          if (YY <= HY.bottom) return HY.domTop + (YY - HY.top);
          bY = HY.bottom, lY = HY.domBottom
        }
      }
      fromDOM(YY) {
        for (let QY = 0, bY = 0, lY = 0;; QY++) {
          let HY = QY < this.viewports.length ? this.viewports[QY] : null;
          if (!HY || YY < HY.domTop) return bY + (YY - lY) / this.scale;
          if (YY <= HY.domBottom) return HY.top + (YY - HY.domTop);
          bY = HY.bottom, lY = HY.domBottom
        }
      }
      eq(YY) {
        return YY instanceof yH && (this.scale == YY.scale && this.viewports.length == YY.viewports.length && this.viewports.every(((QY, bY) => QY.from == YY.viewports[bY].from && QY.to == YY.viewports[bY].to)))
      }
    }

    function pH(YY, QY) {
      if (1 == QY.scale) return YY;
      let bY = QY.toDOM(YY.top),
        lY = QY.toDOM(YY.bottom);
      return new El(YY.from, YY.length, bY, lY - bY, Array.isArray(YY._content) ? YY._content.map((YY => pH(YY, QY))) : YY._content)
    }
    const ZH = lY.r.define({
        combine: YY => YY.join(" ")
      }),
      fH = lY.r.define({
        combine: YY => YY.indexOf(!0) > -1
      }),
      CH = HY.b.newName(),
      oH = HY.b.newName(),
      FH = HY.b.newName(),
      xH = {
        "&light": "." + oH,
        "&dark": "." + FH
      };

    function KH(YY, QY, bY) {
      return new HY.b(QY, {
        finish: QY => /&/.test(QY) ? QY.replace(/&\w*/, (QY => {
          if ("&" == QY) return YY;
          if (!bY || !bY[QY]) throw new RangeError(`Unsupported selector: ${QY}`);
          return bY[QY]
        })) : YY + " " + QY
      })
    }
    const eH = KH("." + CH, {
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
      }, xH),
      DH = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      GH = mY.ie && mY.ie_version <= 11;
    class AH {
      constructor(YY) {
        this.view = YY, this.active = !1, this.editContext = null, this.selectionRange = new kY, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = YY.contentDOM, this.observer = new MutationObserver((QY => {
          for (let YY of QY) this.queue.push(YY);
          (mY.ie && mY.ie_version <= 11 || mY.ios && YY.composing) && QY.some((YY => "childList" == YY.type && YY.removedNodes.length || "characterData" == YY.type && YY.oldValue.length > YY.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !mY.android || !1 === YY.constructor.EDIT_CONTEXT || mY.chrome && mY.chrome_version < 126 || (this.editContext = new PH(YY), YY.state.facet(aQ) && (YY.contentDOM.editContext = this.editContext.editContext)), GH && (this.onCharData = YY => {
          this.queue.push({
            target: YY.target,
            type: "characterData",
            oldValue: YY.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.WK = this.WK.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var YY;
          (null === (YY = this.view.docView) || void 0 === YY ? void 0 : YY.lastUpdate) < Date.now() - 75 && this.WK()
        })), this.resizeScroll.observe(YY.scrollDOM)), this.addWindowListeners(this.win = YY.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((YY => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), YY.length > 0 && YY[YY.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((YY => {
          YY.length > 0 && YY[YY.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(YY) {
        this.view.inputState.runHandlers("scroll", YY), this.intersecting && this.view.measure()
      }
      onScroll(YY) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(YY)
      }
      WK() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(YY) {
        ("change" != YY.type && YY.type || YY.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(YY) {
        if (this.gapIntersection && (YY.length != this.gaps.length || this.gaps.some(((QY, bY) => QY != YY[bY])))) {
          this.gapIntersection.disconnect();
          for (let QY of YY) this.gapIntersection.observe(QY);
          this.gaps = YY
        }
      }
      onSelectionChange(YY) {
        let QY = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: bY
        } = this, lY = this.selectionRange;
        if (bY.state.facet(aQ) ? bY.root.activeElement != this.dom : !NY(this.dom, lY)) return;
        let HY = lY.anchorNode && bY.docView.tile.nearest(lY.anchorNode);
        HY && HY.isWidget() && HY.widget.ignoreEvent(YY) ? QY || (this.selectionChanged = !1) : (mY.ie && mY.ie_version <= 11 || mY.android && mY.chrome) && !bY.state.selection.main.empty && lY.focusNode && sY(lY.focusNode, lY.focusOffset, lY.anchorNode, lY.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: YY
        } = this, QY = EY(YY.root);
        if (!QY) return !1;
        let bY = mY.safari && 11 == YY.root.nodeType && YY.root.activeElement == this.dom && function(YY, QY) {
          if (QY.getComposedRanges) {
            let bY = QY.getComposedRanges(YY.root)[0];
            if (bY) return mH(YY, bY)
          }
          let bY = null;

          function lY(YY) {
            YY.preventDefault(), YY.stopImmediatePropagation(), bY = YY.getTargetRanges()[0]
          }
          return YY.contentDOM.addEventListener("beforeinput", lY, !0), YY.dom.ownerDocument.execCommand("indent"), YY.contentDOM.removeEventListener("beforeinput", lY, !0), bY ? mH(YY, bY) : null
        }(this.view, QY) || QY;
        if (!bY || this.selectionRange.eq(bY)) return !1;
        let lY = NY(this.dom, bY);
        return lY && !this.selectionChanged && YY.inputState.lastFocusTime > Date.now() - 200 && YY.inputState.lastTouchTime < Date.now() - 300 && function(YY, QY) {
          let bY = QY.focusNode,
            lY = QY.focusOffset;
          if (!bY || QY.anchorNode != bY || QY.anchorOffset != lY) return !1;
          for (lY = Math.min(lY, XY(bY));;)
            if (lY) {
              if (1 != bY.nodeType) return !1;
              let YY = bY.childNodes[lY - 1];
              "false" == YY.contentEditable ? lY-- : (bY = YY, lY = XY(bY))
            } else {
              if (bY == YY) return !0;
              lY = nY(bY), bY = bY.parentNode
            }
        }(this.dom, bY) ? (this.view.inputState.lastFocusTime = 0, YY.docView.updateSelection(), !1) : (this.selectionRange.setRange(bY), lY && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(YY, QY) {
        this.selectionRange.set(YY.node, YY.offset, QY.node, QY.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let YY = 0,
          QY = null;
        for (let bY = this.dom; bY;)
          if (1 == bY.nodeType) !QY && YY < this.scrollTargets.length && this.scrollTargets[YY] == bY ? YY++ : QY || (QY = this.scrollTargets.slice(0, YY)), QY && QY.push(bY), bY = bY.assignedSlot || bY.parentNode;
          else {
            if (11 != bY.nodeType) break;
            bY = bY.host
          } if (YY < this.scrollTargets.length && !QY && (QY = this.scrollTargets.slice(0, YY)), QY) {
          for (let YY of this.scrollTargets) YY.removeEventListener("scroll", this.onScroll);
          for (let YY of this.scrollTargets = QY) YY.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(YY) {
        if (!this.active) return YY();
        try {
          return this.stop(), YY()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, DH), GH && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), GH && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(YY, QY) {
        var bY;
        if (!this.delayedAndroidKey) {
          let YY = () => {
            let YY = this.delayedAndroidKey;
            if (YY) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = YY.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && YY.force && HQ(this.dom, YY.key, YY.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(YY)
        }
        this.delayedAndroidKey && "Enter" != YY || (this.delayedAndroidKey = {
          key: YY,
          keyCode: QY,
          force: this.lastChange < Date.now() - 50 || !!(null === (bY = this.delayedAndroidKey) || void 0 === bY ? void 0 : bY.force)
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
        for (let YY of this.observer.takeRecords()) this.queue.push(YY);
        return this.queue
      }
      processRecords() {
        let YY = this.pendingRecords();
        YY.length && (this.queue = []);
        let QY = -1,
          bY = -1,
          lY = !1;
        for (let HY of YY) {
          let YY = this.readMutation(HY);
          YY && (YY.typeOver && (lY = !0), -1 == QY ? ({
            from: QY,
            to: bY
          } = YY) : (QY = Math.min(YY.from, QY), bY = Math.max(YY.to, bY)))
        }
        return {
          from: QY,
          to: bY,
          typeOver: lY
        }
      }
      readChange() {
        let {
          from: YY,
          to: QY,
          typeOver: bY
        } = this.processRecords(), lY = this.selectionChanged && NY(this.dom, this.selectionRange);
        if (YY < 0 && !lY) return null;
        YY > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let HY = new bl(this.view, YY, QY, bY);
        return this.view.docView.domChanged = {
          newSel: HY.newSel ? HY.newSel.main : null
        }, HY
      }
      flush() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        YY && this.readSelectionRange();
        let QY = this.readChange();
        if (!QY) return this.view.requestMeasure(), !1;
        let bY = this.view.state,
          lY = Hl(this.view, QY);
        return this.view.state == bY && (QY.domChanged || QY.newSel && !Bl(this.view.state.selection, QY.newSel.main)) && this.view.update([]), lY
      }
      readMutation(YY) {
        let QY = this.view.docView.tile.nearest(YY.target);
        if (!QY || QY.isWidget()) return null;
        if (QY.markDirty("attributes" == YY.type), "childList" == YY.type) {
          let bY = LH(QY, YY.previousSibling || YY.target.previousSibling, -1),
            lY = LH(QY, YY.nextSibling || YY.target.nextSibling, 1);
          return {
            from: bY ? QY.posAfter(bY) : QY.posAtStart,
            to: lY ? QY.posBefore(lY) : QY.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == YY.type ? {
          from: QY.posAtStart,
          to: QY.posAtEnd,
          typeOver: YY.target.nodeValue == YY.oldValue
        } : null
      }
      setWindow(YY) {
        YY != this.win && (this.removeWindowListeners(this.win), this.win = YY, this.addWindowListeners(this.win))
      }
      addWindowListeners(YY) {
        YY.addEventListener("resize", this.WK), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : YY.addEventListener("beforeprint", this.onPrint), YY.addEventListener("scroll", this.onScroll), YY.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(YY) {
        YY.removeEventListener("scroll", this.onScroll), YY.removeEventListener("resize", this.WK), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : YY.removeEventListener("beforeprint", this.onPrint), YY.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(YY) {
        this.editContext && (this.editContext.update(YY), YY.startState.facet(aQ) != YY.state.facet(aQ) && (YY.view.contentDOM.editContext = YY.state.facet(aQ) ? this.editContext.editContext : null))
      }
      destroy() {
        var YY, QY, bY;
        this.stop(), null === (YY = this.intersection) || void 0 === YY || YY.disconnect(), null === (QY = this.gapIntersection) || void 0 === QY || QY.disconnect(), null === (bY = this.resizeScroll) || void 0 === bY || bY.disconnect();
        for (let lY of this.scrollTargets) lY.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function LH(YY, QY, bY) {
      for (; QY;) {
        let lY = fb.get(QY);
        if (lY && lY.parent == YY) return lY;
        let HY = QY.parentNode;
        QY = HY != YY.dom ? HY : bY > 0 ? QY.nextSibling : QY.previousSibling
      }
      return null
    }

    function mH(YY, QY) {
      let bY = QY.startContainer,
        lY = QY.startOffset,
        HY = QY.endContainer,
        vY = QY.endOffset,
        qY = YY.docView.domAtPos(YY.state.selection.main.anchor, 1);
      return sY(qY.node, qY.offset, HY, vY) && ([bY, lY, HY, vY] = [HY, vY, bY, lY]), {
        anchorNode: bY,
        anchorOffset: lY,
        focusNode: HY,
        focusOffset: vY
      }
    }
    class PH {
      constructor(YY) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(YY.state);
        let QY = this.editContext = new window.EditContext({
          text: YY.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, YY.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(YY.state.selection.main.head)
        });
        this.handlers.textupdate = bY => {
          let HY = YY.state.selection.main,
            {
              anchor: vY,
              head: qY
            } = HY,
            BY = this.toEditorPos(bY.updateRangeStart),
            VY = this.toEditorPos(bY.updateRangeEnd);
          YY.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: bY.updateRangeStart,
            editorBase: BY,
            drifted: !1
          });
          let yY = VY - BY > bY.text.length;
          BY == this.from && vY < this.from ? BY = vY : VY == this.to && vY > this.to && (VY = vY);
          let pY = ql(YY.state.sliceDoc(BY, VY), bY.text, (yY ? HY.from : HY.to) - BY, yY ? "end" : null);
          if (!pY) {
            let QY = lY.k.single(this.toEditorPos(bY.selectionStart), this.toEditorPos(bY.selectionEnd));
            return void(Bl(QY, HY) || YY.dispatch({
              selection: QY,
              userEvent: "select"
            }))
          }
          let ZY = {
            from: pY.from + BY,
            to: pY.toA + BY,
            insert: lY.H.of(bY.text.slice(pY.from, pY.toB).split("\n"))
          };
          if ((mY.mac || mY.android) && ZY.from == qY - 1 && /^\. ?$/.test(bY.text) && "off" == YY.contentDOM.getAttribute("autocorrect") && (ZY = {
              from: BY,
              to: VY,
              insert: lY.H.of([bY.text.replace(".", " ")])
            }), this.pendingContextChange = ZY, !YY.state.readOnly) {
            let QY = this.to - this.from + (ZY.to - ZY.from + ZY.insert.length);
            vl(YY, ZY, lY.k.single(this.toEditorPos(bY.selectionStart, QY), this.toEditorPos(bY.selectionEnd, QY)))
          }
          this.pendingContextChange && (this.revertPending(YY.state), this.setSelection(YY.state)), ZY.from < ZY.to && !ZY.insert.length && YY.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(QY.text.slice(Math.max(0, bY.updateRangeStart - 1), Math.min(QY.text.length, bY.updateRangeStart + 1))) && this.handlers.compositionend(bY)
        }, this.handlers.characterboundsupdate = bY => {
          let lY = [],
            HY = null;
          for (let QY = this.toEditorPos(bY.rangeStart), vY = this.toEditorPos(bY.rangeEnd); QY < vY; QY++) {
            let bY = YY.coordsForChar(QY);
            HY = bY && new DOMRect(bY.left, bY.top, bY.right - bY.left, bY.bottom - bY.top) || HY || new DOMRect, lY.push(HY)
          }
          QY.updateCharacterBounds(bY.rangeStart, lY)
        }, this.handlers.textformatupdate = QY => {
          let bY = [];
          for (let YY of QY.getTextFormats()) {
            let QY = YY.underlineStyle,
              lY = YY.underlineThickness;
            if (!/none/i.test(QY) && !/none/i.test(lY)) {
              let HY = this.toEditorPos(YY.rangeStart),
                vY = this.toEditorPos(YY.rangeEnd);
              if (HY < vY) {
                let YY = `text-decoration: underline ${/^[a-z]/.test(QY)?QY+" ":"Dashed"==QY?"dashed ":"Squiggle"==QY?"wavy ":""}${/thin/i.test(lY)?1:2}px`;
                bY.push(gY.mark({
                  attributes: {
                    style: YY
                  }
                }).range(HY, vY))
              }
            }
          }
          YY.dispatch({
            effects: nQ.of(gY.set(bY))
          })
        }, this.handlers.compositionstart = () => {
          YY.inputState.composing < 0 && (YY.inputState.composing = 0, YY.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (YY.inputState.composing = -1, YY.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: QY
            } = this.composing;
            this.composing = null, QY && this.reset(YY.state)
          }
        };
        for (let bY in this.handlers) QY.addEventListener(bY, this.handlers[bY]);
        this.measureReq = {
          read: YY => {
            this.editContext.updateControlBounds(YY.contentDOM.getBoundingClientRect());
            let QY = EY(YY.root);
            QY && QY.rangeCount && this.editContext.updateSelectionBounds(QY.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(YY) {
        let QY = 0,
          bY = !1,
          lY = this.pendingContextChange;
        return YY.changes.iterChanges(((HY, vY, qY, BY, VY) => {
          if (bY) return;
          let yY = VY.length - (vY - HY);
          if (lY && vY >= lY.to) {
            if (lY.from == HY && lY.to == vY && lY.insert.eq(VY)) return lY = this.pendingContextChange = null, QY += yY, void(this.to += yY);
            lY = null, this.revertPending(YY.state)
          }
          if (HY += QY, (vY += QY) <= this.from) this.from += yY, this.to += yY;
          else if (HY < this.to) {
            if (HY < this.from || vY > this.to || this.to - this.from + VY.length > 3e4) return void(bY = !0);
            this.editContext.updateText(this.toContextPos(HY), this.toContextPos(vY), VY.toString()), this.to += yY
          }
          QY += yY
        })), lY && !bY && this.revertPending(YY.state), !bY
      }
      update(YY) {
        let QY = this.pendingContextChange,
          bY = YY.startState.selection.main;
        this.composing && (this.composing.drifted || !YY.changes.touchesRange(bY.from, bY.to) && YY.transactions.some((YY => !YY.isUserEvent("input.type") && YY.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = YY.changes.mapPos(this.composing.editorBase)) : this.applyEdits(YY) && this.rangeIsValid(YY.state) ? (YY.docChanged || YY.selectionSet || QY) && this.setSelection(YY.state) : (this.pendingContextChange = null, this.reset(YY.state)), (YY.geometryChanged || YY.docChanged || YY.selectionSet) && YY.view.requestMeasure(this.measureReq)
      }
      resetRange(YY) {
        let {
          head: QY
        } = YY.selection.main;
        this.from = Math.max(0, QY - 1e4), this.to = Math.min(YY.doc.length, QY + 1e4)
      }
      reset(YY) {
        this.resetRange(YY), this.editContext.updateText(0, this.editContext.text.length, YY.doc.sliceString(this.from, this.to)), this.setSelection(YY)
      }
      revertPending(YY) {
        let QY = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(QY.from), this.toContextPos(QY.from + QY.insert.length), YY.doc.sliceString(QY.from, QY.to))
      }
      setSelection(YY) {
        let {
          main: QY
        } = YY.selection, bY = this.toContextPos(Math.max(this.from, Math.min(this.to, QY.anchor))), lY = this.toContextPos(QY.head);
        this.editContext.selectionStart == bY && this.editContext.selectionEnd == lY || this.editContext.updateSelection(bY, lY)
      }
      rangeIsValid(YY) {
        let {
          head: QY
        } = YY.selection.main;
        return !(this.from > 0 && QY - this.from < 500 || this.to < YY.doc.length && this.to - QY < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        YY = Math.min(YY, QY);
        let bY = this.composing;
        return bY && bY.drifted ? bY.editorBase + (YY - bY.contextBase) : YY + this.from
      }
      toContextPos(YY) {
        let QY = this.composing;
        return QY && QY.drifted ? QY.contextBase + (YY - QY.editorBase) : YY - this.from
      }
      destroy() {
        for (let YY in this.handlers) this.editContext.removeEventListener(YY, this.handlers[YY])
      }
    }
    class rH {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get sHY() {
        return this.viewState.sHY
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
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var QY;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), YY.parent && YY.parent.appendChild(this.dom);
        let {
          dispatch: bY
        } = YY;
        this.dispatchTransactions = YY.dispatchTransactions || bY && (YY => YY.forEach((YY => bY(YY, this)))) || (YY => this.update(YY)), this.dispatch = this.dispatch.bind(this), this._root = YY.root || function(YY) {
          for (; YY;) {
            if (YY && (9 == YY.nodeType || 11 == YY.nodeType && YY.host)) return YY;
            YY = YY.assignedSlot || YY.parentNode
          }
          return null
        }(YY.parent) || document, this.viewState = new lH(this, YY.state || lY.o.create(YY)), YY.scrollTo && YY.scrollTo.is(sQ) && (this.viewState.scrollTarget = YY.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(TQ).map((YY => new SQ(YY)));
        for (let lY of this.plugins) lY.update(this);
        this.observer = new AH(this), this.inputState = new Vl(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Ob(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (QY = document.fonts) || void 0 === QY ? void 0 : QY.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        let HY = 1 == QY.length && QY[0] instanceof lY.L ? QY : 1 == QY.length && Array.isArray(QY[0]) ? QY[0] : [this.state.update(...QY)];
        this.dispatchTransactions(HY, this)
      }
      update(YY) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let QY, bY = !1,
          HY = !1,
          vY = this.state;
        for (let lY of YY) {
          if (lY.startState != vY) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          vY = lY.state
        }
        if (this.destroyed) return void(this.viewState.state = vY);
        let qY = this.hasFocus,
          BY = 0,
          VY = null;
        YY.some((YY => YY.annotation(wl))) ? (this.inputState.notifiedFocused = qY, BY = 1) : qY != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = qY, VY = dl(vY, qY), VY || (BY = 1));
        let yY = this.observer.delayedAndroidKey,
          pY = null;
        if (yY ? (this.observer.clearDelayedAndroidKey(), pY = this.observer.readChange(), (pY && !this.state.doc.eq(vY.doc) || !this.state.selection.eq(vY.selection)) && (pY = null)) : this.observer.clear(), vY.facet(lY.o.phrases) != this.state.facet(lY.o.phrases)) return this.setState(vY);
        QY = pb.create(this, vY, YY), QY.flags |= BY;
        let ZY = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let QY of YY) {
            if (ZY && (ZY = ZY.map(QY.changes)), QY.scrollIntoView) {
              let {
                main: YY
              } = QY.state.selection, {
                x: bY,
                y: HY
              } = this.state.facet(rH.cursorScrollMargin);
              ZY = new IQ(YY.empty ? YY : lY.k.cursor(YY.head, YY.head > YY.anchor ? -1 : 1), "nearest", "nearest", HY, bY)
            }
            for (let YY of QY.effects) YY.is(sQ) && (ZY = YY.value.clip(this.state))
          }
          this.viewState.update(QY, ZY), this.bidiCache = hH.update(this.bidiCache, QY.changes), QY.empty || (this.updatePlugins(QY), this.inputState.update(QY)), bY = this.docView.update(QY), this.state.facet(Vb) != this.styleModules && this.mountStyles(), HY = this.updateAttrs(), this.showAnnouncements(YY), this.docView.updateSelection(bY, YY.some((YY => YY.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (QY.startState.facet(ZH) != QY.state.facet(ZH) && (this.viewState.mustMeasureContent = !0), (bY || HY || ZY || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), bY && this.docViewUpdate(), !QY.empty)
          for (let lY of this.state.facet(iQ)) try {
            lY(QY)
          } catch (fY) {
            MQ(this.state, fY, "update listener")
          }(VY || pY) && Promise.resolve().then((() => {
            VY && this.state == VY.startState && this.dispatch(VY), pY && !Hl(this, pY) && yY.force && HQ(this.contentDOM, yY.key, yY.keyCode)
          }))
      }
      setState(YY) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = YY);
        this.updateState = 2;
        let QY = this.hasFocus;
        try {
          for (let YY of this.plugins) YY.destroy(this);
          this.viewState = new lH(this, YY), this.plugins = YY.facet(TQ).map((YY => new SQ(YY))), this.pluginMap.clear();
          for (let YY of this.plugins) YY.update(this);
          this.docView.destroy(), this.docView = new Ob(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        QY && this.focus(), this.requestMeasure()
      }
      updatePlugins(YY) {
        let QY = YY.startState.facet(TQ),
          bY = YY.state.facet(TQ);
        if (QY != bY) {
          let lY = [];
          for (let HY of bY) {
            let bY = QY.indexOf(HY);
            if (bY < 0) lY.push(new SQ(HY));
            else {
              let QY = this.plugins[bY];
              QY.mustUpdate = YY, lY.push(QY)
            }
          }
          for (let QY of this.plugins) QY.mustUpdate != YY && QY.destroy(this);
          this.plugins = lY, this.pluginMap.clear()
        } else
          for (let lY of this.plugins) lY.mustUpdate = YY;
        for (let lY = 0; lY < this.plugins.length; lY++) this.plugins[lY].update(this);
        QY != bY && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let QY of this.plugins) {
          let bY = QY.value;
          if (bY && bY.docViewUpdate) try {
            bY.docViewUpdate(this)
          } catch (YY) {
            MQ(this.state, YY, "doc view update listener")
          }
        }
      }
      measure() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, YY && this.observer.forceFlush();
        let QY = null,
          bY = this.viewState.scrollParent,
          lY = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: HY,
            scrollAnchorHeight: vY
          } = this.viewState;
        Math.abs(lY - this.viewState.scrollOffset) > 1 && (vY = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let YY = 0;; YY++) {
            if (vY < 0)
              if (vQ(bY || this.win)) HY = -1, vY = this.viewState.heightMap.height;
              else {
                let YY = this.viewState.scrollAnchorAt(lY);
                HY = YY.from, vY = YY.top
              } this.updateState = 1;
            let BY = this.viewState.measure();
            if (!BY && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (YY > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let VY = [];
            4 & BY || ([this.measureRequests, VY] = [VY, this.measureRequests]);
            let yY = VY.map((YY => {
                try {
                  return YY.read(this)
                } catch (QY) {
                  return MQ(this.state, QY), cH
                }
              })),
              pY = pb.create(this, this.state, []),
              ZY = !1;
            pY.flags |= BY, QY ? QY.flags |= BY : QY = pY, this.updateState = 2, pY.empty || (this.updatePlugins(pY), this.inputState.update(pY), this.updateAttrs(), ZY = this.docView.update(pY), ZY && this.docViewUpdate());
            for (let YY = 0; YY < VY.length; YY++)
              if (yY[YY] != cH) try {
                let QY = VY[YY];
                QY.write && QY.write(yY[YY], this)
              } catch (qY) {
                MQ(this.state, qY)
              }
            if (ZY && this.docView.updateSelection(!0), !pY.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, vY = -1;
                  continue
                } {
                  let YY = ((HY < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(HY).top) - vY) / this.scaleY;
                  if ((YY > 1 || YY < -1) && (bY == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    lY += YY, bY ? bY.scrollTop += YY : this.win.scrollBy(0, YY), vY = -1;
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
        if (QY && !QY.empty)
          for (let BY of this.state.facet(iQ)) BY(QY)
      }
      get themeClasses() {
        return CH + " " + (this.state.facet(fH) ? FH : oH) + " " + this.state.facet(ZH)
      }
      updateAttrs() {
        let YY = wH(this, JQ, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          QY = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(aQ) ? "true" : "false",
            class: "cm-content",
            style: `${mY.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (QY["aria-readonly"] = "true"), wH(this, kQ, QY);
        let bY = this.observer.ignore((() => {
          let bY = cY(this.contentDOM, this.contentAttrs, QY),
            lY = cY(this.dom, this.editorAttrs, YY);
          return bY || lY
        }));
        return this.editorAttrs = YY, this.contentAttrs = QY, bY
      }
      showAnnouncements(YY) {
        let QY = !0;
        for (let bY of YY)
          for (let YY of bY.effects)
            if (YY.is(rH.announce)) {
              QY && (this.announceDOM.textContent = ""), QY = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = YY.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(Vb);
        let YY = this.state.facet(rH.cspNonce);
        HY.b.mount(this.root, this.styleModules.concat(eH).reverse(), YY ? {
          nonce: YY
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(YY) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), YY) {
          if (this.measureRequests.indexOf(YY) > -1) return;
          if (null != YY.key)
            for (let QY = 0; QY < this.measureRequests.length; QY++)
              if (this.measureRequests[QY].key === YY.key) return void(this.measureRequests[QY] = YY);
          this.measureRequests.push(YY)
        }
      }
      plugin(YY) {
        let QY = this.pluginMap.get(YY);
        return (void 0 === QY || QY && QY.plugin != YY) && this.pluginMap.set(YY, QY = this.plugins.find((QY => QY.plugin == YY)) || null), QY && QY.update(this).value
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
      elementAtHeight(YY) {
        return this.readMeasured(), this.viewState.elementAtHeight(YY)
      }
      lineBlockAtHeight(YY) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(YY)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(YY) {
        return this.viewState.lineBlockAt(YY)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(YY, QY, bY) {
        return ab(this, YY, sb(this, YY, QY, bY))
      }
      moveByGroup(YY, QY) {
        return ab(this, YY, sb(this, YY, QY, (QY => function(YY, QY, bY) {
          let HY = YY.state.charCategorizer(QY),
            vY = HY(bY);
          return YY => {
            let QY = HY(YY);
            return vY == lY.h.Space && (vY = QY), vY == QY
          }
        }(this, YY.head, QY))))
      }
      visualLineSide(YY, QY) {
        let bY = this.bidiSpans(YY),
          HY = this.textDirectionAt(YY.from),
          vY = bY[QY ? bY.length - 1 : 0];
        return lY.k.cursor(vY.side(QY, HY) + YY.from, vY.forward(!QY, HY) ? 1 : -1)
      }
      moveToLineBoundary(YY, QY) {
        return function(YY, QY, bY, HY) {
          let vY = Ib(YY, QY.head, QY.assoc || -1),
            qY = HY && vY.type == dY.Text && (YY.lineWrapping || vY.widgetLineBreaks) ? YY.coordsAtPos(QY.assoc < 0 && QY.head > vY.from ? QY.head - 1 : QY.head) : null;
          if (qY) {
            let QY = YY.dom.getBoundingClientRect(),
              HY = YY.textDirectionAt(vY.from),
              BY = YY.posAtCoords({
                x: bY == (HY == yQ.LTR) ? QY.right - 1 : QY.left + 1,
                y: (qY.top + qY.bottom) / 2
              });
            if (null != BY) return lY.k.cursor(BY, bY ? -1 : 1)
          }
          return lY.k.cursor(bY ? vY.to : vY.from, bY ? -1 : 1)
        }(this, YY, QY, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(YY, QY, bY) {
        return ab(this, YY, function(YY, QY, bY, HY) {
          let vY = QY.head,
            qY = bY ? 1 : -1;
          if (vY == (bY ? YY.state.doc.length : 0)) return lY.k.cursor(vY, QY.assoc);
          let BY, VY = QY.goalColumn,
            yY = YY.contentDOM.getBoundingClientRect(),
            pY = YY.coordsAtPos(vY, QY.assoc || ((QY.empty ? bY : QY.head == QY.from) ? 1 : -1)),
            ZY = YY.documentTop;
          if (pY) null == VY && (VY = pY.left - yY.left), BY = qY < 0 ? pY.top : pY.bottom;
          else {
            let QY = YY.viewState.lineBlockAt(vY);
            null == VY && (VY = Math.min(yY.right - yY.left, YY.defaultCharacterWidth * (vY - QY.from))), BY = (qY < 0 ? QY.top : QY.bottom) + ZY
          }
          let fY = yY.left + VY,
            CY = YY.viewState.heightOracle.textHeight >> 1,
            oY = null !== HY && void 0 !== HY ? HY : CY;
          for (let FY = 0;; FY += CY) {
            let QY = BY + (oY + FY) * qY,
              HY = Tb(YY, {
                x: fY,
                y: QY
              }, !1, qY);
            if (bY ? QY > yY.bottom : QY < yY.top) return lY.k.cursor(HY.pos, HY.assoc);
            let vY = YY.coordsAtPos(HY.pos, HY.assoc),
              pY = vY ? (vY.top + vY.bottom) / 2 : 0;
            if (!vY || (bY ? pY > BY : pY < BY)) return lY.k.cursor(HY.pos, HY.assoc, void 0, VY)
          }
        }(this, YY, QY, bY))
      }
      domAtPos(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(YY, QY)
      }
      posAtDOM(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(YY, QY)
      }
      posAtCoords(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let bY = Tb(this, YY, QY);
        return bY && bY.pos
      }
      posAndSideAtCoords(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), Tb(this, YY, QY)
      }
      coordsAtPos(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let bY = this.docView.coordsAt(YY, QY);
        if (!bY || bY.left == bY.right) return bY;
        let lY = this.state.doc.lineAt(YY),
          HY = this.bidiSpans(lY);
        return TY(bY, HY[DQ.find(HY, YY - lY.from, -1, QY)].dir == yQ.LTR == QY > 0)
      }
      coordsForChar(YY) {
        return this.readMeasured(), this.docView.coordsForChar(YY)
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
      textDirectionAt(YY) {
        return !this.state.facet(EQ) || YY < this.viewport.from || YY > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(YY))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(YY) {
        if (YY.length > jH) return rQ(YY.length);
        let QY, bY = this.textDirectionAt(YY.from);
        for (let HY of this.bidiCache)
          if (HY.from == YY.from && HY.dir == bY && (HY.fresh || GQ(HY.isolates, QY = vb(this, YY)))) return HY.order;
        QY || (QY = vb(this, YY));
        let lY = PQ(YY.text, bY, QY);
        return this.bidiCache.push(new hH(YY.from, YY.to, bY, QY, !0, lY)), lY
      }
      get hasFocus() {
        var YY;
        return (this.dom.ownerDocument.hasFocus() || mY.safari && (null === (YY = this.inputState) || void 0 === YY ? void 0 : YY.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          bQ(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(YY) {
        this._root != YY && (this._root = YY, this.observer.setWindow((9 == YY.nodeType ? YY : YY.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let YY of this.plugins) YY.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var bY, HY, vY, qY;
        return sQ.of(new IQ("number" == typeof YY ? lY.k.cursor(YY) : YY, null !== (bY = QY.y) && void 0 !== bY ? bY : "nearest", null !== (HY = QY.x) && void 0 !== HY ? HY : "nearest", null !== (vY = QY.yMargin) && void 0 !== vY ? vY : 5, null !== (qY = QY.xMargin) && void 0 !== qY ? qY : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: YY,
          scrollLeft: QY
        } = this.scrollDOM, bY = this.viewState.scrollAnchorAt(YY);
        return sQ.of(new IQ(lY.k.cursor(bY.from), "start", "start", bY.top - YY, QY, !0))
      }
      setTabFocusMode(YY) {
        null == YY ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof YY ? this.inputState.tabFocusMode = YY ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + YY)
      }
      static domEventHandlers(YY) {
        return RQ.define((() => ({})), {
          eventHandlers: YY
        })
      }
      static domEventObservers(YY) {
        return RQ.define((() => ({})), {
          eventObservers: YY
        })
      }
      static theme(YY, QY) {
        let bY = HY.b.newName(),
          lY = [ZH.of(bY), Vb.of(KH(`.${bY}`, YY))];
        return QY && QY.dark && lY.push(fH.of(!0)), lY
      }
      static baseTheme(YY) {
        return lY.v.lowest(Vb.of(KH("." + CH, YY, xH)))
      }
      static findFromDOM(YY) {
        var QY;
        let bY = YY.querySelector(".cm-content"),
          lY = bY && fb.get(bY) || fb.get(YY);
        return (null === (QY = null === lY || void 0 === lY ? void 0 : lY.root) || void 0 === QY ? void 0 : QY.view) || null
      }
    }
    rH.styleModule = Vb, rH.inputHandler = uQ, rH.clipboardInputFilter = WQ, rH.clipboardOutputFilter = tQ, rH.scrollHandler = NQ, rH.focusChangeEffect = OQ, rH.perLineTextDirection = EQ, rH.exceptionSink = zQ, rH.updateListener = iQ, rH.editable = aQ, rH.mouseSelectionStyle = gQ, rH.dragMovesSelection = dQ, rH.clickAddsSelectionRange = wQ, rH.cl = Yb, rH.blockWrappers = Qb, rH.outerDecorations = bb, rH.atomicRanges = lb, rH.bidiIsolatedRanges = Hb, rH.cursorScrollMargin = lY.r.define({
      combine: YY => {
        let QY = 5,
          bY = 5;
        for (let lY of YY) "number" == typeof lY ? QY = bY = lY : ({
          x: QY,
          y: bY
        } = lY);
        return {
          x: QY,
          y: bY
        }
      }
    }), rH.scrollMargins = qb, rH.darkTheme = fH, rH.cspNonce = lY.r.define({
      combine: YY => YY.length ? YY[0] : ""
    }), rH.contentAttributes = kQ, rH.editorAttributes = JQ, rH.lineWrapping = rH.contentAttributes.of({
      class: "cm-lineWrapping"
    }), rH.announce = lY.F.define();
    const jH = 4096,
      cH = {};
    class hH {
      constructor(YY, QY, bY, lY, HY, vY) {
        this.from = YY, this.to = QY, this.dir = bY, this.isolates = lY, this.fresh = HY, this.order = vY
      }
      static update(YY, QY) {
        if (QY.empty && !YY.some((YY => YY.fresh))) return YY;
        let bY = [],
          lY = YY.length ? YY[YY.length - 1].dir : yQ.LTR;
        for (let HY = Math.max(0, YY.length - 10); HY < YY.length; HY++) {
          let vY = YY[HY];
          vY.dir != lY || QY.touchesRange(vY.from, vY.to) || bY.push(new hH(QY.mapPos(vY.from, 1), QY.mapPos(vY.to, -1), vY.dir, vY.isolates, !1, vY.order))
        }
        return bY
      }
    }

    function wH(YY, QY, bY) {
      for (let lY = YY.state.facet(QY), HY = lY.length - 1; HY >= 0; HY--) {
        let QY = lY[HY],
          vY = "function" == typeof QY ? QY(YY) : QY;
        vY && PY(vY, bY)
      }
      return bY
    }
    const dH = mY.mac ? "mac" : mY.windows ? "win" : mY.linux ? "linux" : "key";

    function gH(YY, QY, bY) {
      return QY.altKey && (YY = "Alt-" + YY), QY.ctrlKey && (YY = "Ctrl-" + YY), QY.metaKey && (YY = "Meta-" + YY), !1 !== bY && QY.shiftKey && (YY = "Shift-" + YY), YY
    }
    const zH = lY.v.default(rH.domEventHandlers({
        keydown: (YY, QY) => NH(OH(QY.state), YY, QY, "editor")
      })),
      iH = lY.r.define({
        enables: zH
      }),
      uH = new WeakMap;

    function OH(YY) {
      let QY = YY.facet(iH),
        bY = uH.get(QY);
      return bY || uH.set(QY, bY = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dH,
          bY = Object.create(null),
          lY = Object.create(null),
          HY = (YY, QY) => {
            let bY = lY[YY];
            if (null == bY) lY[YY] = QY;
            else if (bY != QY) throw new Error("Key binding " + YY + " is used both as a regular binding and as a multi-stroke prefix")
          },
          vY = (YY, lY, vY, qY, BY) => {
            var VY, yY;
            let pY = bY[YY] || (bY[YY] = Object.create(null)),
              ZY = lY.split(/ (?!$)/).map((YY => function(YY, QY) {
                const bY = YY.split(/-(?!$)/);
                let lY, HY, vY, qY, BY = bY[bY.length - 1];
                "Space" == BY && (BY = " ");
                for (let VY = 0; VY < bY.length - 1; ++VY) {
                  const YY = bY[VY];
                  if (/^(cmd|meta|m)$/i.test(YY)) qY = !0;
                  else if (/^a(lt)?$/i.test(YY)) lY = !0;
                  else if (/^(c|ctrl|control)$/i.test(YY)) HY = !0;
                  else if (/^s(hift)?$/i.test(YY)) vY = !0;
                  else {
                    if (!/^mod$/i.test(YY)) throw new Error("Unrecognized modifier name: " + YY);
                    "mac" == QY ? qY = !0 : HY = !0
                  }
                }
                return lY && (BY = "Alt-" + BY), HY && (BY = "Ctrl-" + BY), qY && (BY = "Meta-" + BY), vY && (BY = "Shift-" + BY), BY
              }(YY, QY)));
            for (let QY = 1; QY < ZY.length; QY++) {
              let bY = ZY.slice(0, QY).join(" ");
              HY(bY, !0), pY[bY] || (pY[bY] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [QY => {
                  let lY = tH = {
                    view: QY,
                    prefix: bY,
                    scope: YY
                  };
                  return setTimeout((() => {
                    tH == lY && (tH = null)
                  }), EH), !0
                }]
              })
            }
            let fY = ZY.join(" ");
            HY(fY, !1);
            let CY = pY[fY] || (pY[fY] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (yY = null === (VY = pY._any) || void 0 === VY ? void 0 : VY.run) || void 0 === yY ? void 0 : yY.slice()) || []
            });
            vY && CY.run.push(vY), qY && (CY.preventDefault = !0), BY && (CY.stopPropagation = !0)
          };
        for (let qY of YY) {
          let YY = qY.scope ? qY.scope.split(" ") : ["editor"];
          if (qY.any)
            for (let QY of YY) {
              let YY = bY[QY] || (bY[QY] = Object.create(null));
              YY._any || (YY._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: lY
              } = qY;
              for (let QY in YY) YY[QY].run.push((YY => lY(YY, UH)))
            }
          let lY = qY[QY] || qY.key;
          if (lY)
            for (let QY of YY) vY(QY, lY, qY.run, qY.preventDefault, qY.stopPropagation), qY.shift && vY(QY, "Shift-" + lY, qY.shift, qY.preventDefault, qY.stopPropagation)
        }
        return bY
      }(QY.reduce(((YY, QY) => YY.concat(QY)), []))), bY
    }

    function WH(YY, QY, bY) {
      return NH(OH(YY.state), QY, YY, bY)
    }
    let tH = null;
    const EH = 4e3;
    let UH = null;

    function NH(YY, QY, bY, HY) {
      UH = QY;
      let yY = function(YY) {
          var QY = !(BY && YY.metaKey && YY.shiftKey && !YY.ctrlKey && !YY.altKey || VY && YY.shiftKey && YY.key && 1 == YY.key.length || "Unidentified" == YY.key) && YY.key || (YY.shiftKey ? qY : vY)[YY.keyCode] || YY.key || "Unidentified";
          return "Esc" == QY && (QY = "Escape"), "Del" == QY && (QY = "Delete"), "Left" == QY && (QY = "ArrowLeft"), "Up" == QY && (QY = "ArrowUp"), "Right" == QY && (QY = "ArrowRight"), "Down" == QY && (QY = "ArrowDown"), QY
        }(QY),
        pY = (0, lY.O)(yY, 0),
        ZY = (0, lY.Q)(pY) == yY.length && " " != yY,
        fY = "",
        CY = !1,
        oY = !1,
        FY = !1;
      tH && tH.view == bY && tH.scope == HY && (fY = tH.prefix + " ", Cl.indexOf(QY.keyCode) < 0 && (oY = !0, tH = null));
      let xY, KY, eY = new Set,
        DY = YY => {
          if (YY) {
            for (let QY of YY.run)
              if (!eY.has(QY) && (eY.add(QY), QY(bY))) return YY.stopPropagation && (FY = !0), !0;
            YY.preventDefault && (YY.stopPropagation && (FY = !0), oY = !0)
          }
          return !1
        },
        GY = YY[HY];
      return GY && (DY(GY[fY + gH(yY, QY, !ZY)]) ? CY = !0 : !ZY || !(QY.altKey || QY.metaKey || QY.ctrlKey) || mY.windows && QY.ctrlKey && QY.altKey || mY.mac && QY.altKey && !QY.ctrlKey && !QY.metaKey || !(xY = vY[QY.keyCode]) || xY == yY ? ZY && QY.shiftKey && DY(GY[fY + gH(yY, QY, !0)]) && (CY = !0) : (DY(GY[fY + gH(xY, QY, !0)]) || QY.shiftKey && (KY = qY[QY.keyCode]) != yY && KY != xY && DY(GY[fY + gH(KY, QY, !1)])) && (CY = !0), !CY && DY(GY._any) && (CY = !0)), oY && (CY = !0), CY && FY && QY.stopPropagation(), UH = null, CY
    }
    class IH {
      constructor(YY, QY, bY, lY, HY) {
        this.className = YY, this.left = QY, this.top = bY, this.width = lY, this.height = HY
      }
      draw() {
        let YY = document.createElement("div");
        return YY.className = this.className, this.adjust(YY), YY
      }
      update(YY, QY) {
        return QY.className == this.className && (this.adjust(YY), !0)
      }
      adjust(YY) {
        YY.style.left = this.left + "px", YY.style.top = this.top + "px", null != this.width && (YY.style.width = this.width + "px"), YY.style.height = this.height + "px"
      }
      eq(YY) {
        return this.left == YY.left && this.top == YY.top && this.width == YY.width && this.height == YY.height && this.className == YY.className
      }
      static forRange(YY, QY, bY) {
        if (bY.empty) {
          let lY = YY.coordsAtPos(bY.head, bY.assoc || 1);
          if (!lY) return [];
          let HY = sH(YY);
          return [new IH(QY, lY.left - HY.left, lY.top - HY.top, null, lY.bottom - lY.top)]
        }
        return function(YY, QY, bY) {
          if (bY.to <= YY.viewport.from || bY.from >= YY.viewport.to) return [];
          let lY = Math.max(bY.from, YY.viewport.from),
            HY = Math.min(bY.to, YY.viewport.to),
            vY = YY.textDirection == yQ.LTR,
            qY = YY.contentDOM,
            BY = qY.getBoundingClientRect(),
            VY = sH(YY),
            yY = qY.querySelector(".cm-line"),
            pY = yY && window.getComputedStyle(yY),
            ZY = BY.left + (pY ? parseInt(pY.paddingLeft) + Math.min(0, parseInt(pY.textIndent)) : 0),
            fY = BY.right - (pY ? parseInt(pY.paddingRight) : 0),
            CY = Ib(YY, lY, 1),
            oY = Ib(YY, HY, -1),
            FY = CY.type == dY.Text ? CY : null,
            xY = oY.type == dY.Text ? oY : null;
          FY && (YY.lineWrapping || CY.widgetLineBreaks) && (FY = nH(YY, lY, 1, FY));
          xY && (YY.lineWrapping || oY.widgetLineBreaks) && (xY = nH(YY, HY, -1, xY));
          if (FY && xY && FY.from == xY.from && FY.to == xY.to) return eY(DY(bY.from, bY.to, FY));
          {
            let QY = FY ? DY(bY.from, null, FY) : GY(CY, !1),
              lY = xY ? DY(null, bY.to, xY) : GY(oY, !0),
              HY = [];
            return (FY || CY).to < (xY || oY).from - (FY && xY ? 1 : 0) || CY.widgetLineBreaks > 1 && QY.bottom + YY.defaultLineHeight / 2 < lY.top ? HY.push(KY(ZY, QY.bottom, fY, lY.top)) : QY.bottom < lY.top && YY.elementAtHeight((QY.bottom + lY.top) / 2).type == dY.Text && (QY.bottom = lY.top = (QY.bottom + lY.top) / 2), eY(QY).concat(HY).concat(eY(lY))
          }

          function KY(YY, bY, lY, HY) {
            return new IH(QY, YY - VY.left, bY - VY.top, Math.max(0, lY - YY), HY - bY)
          }

          function eY(YY) {
            let {
              top: QY,
              bottom: bY,
              horizontal: lY
            } = YY, HY = [];
            for (let vY = 0; vY < lY.length; vY += 2) HY.push(KY(lY[vY], QY, lY[vY + 1], bY));
            return HY
          }

          function DY(QY, bY, lY) {
            let HY = 1e9,
              qY = -1e9,
              BY = [];

            function VY(QY, bY, VY, yY, pY) {
              let CY = YY.coordsAtPos(QY, QY == lY.to ? -2 : 2),
                oY = YY.coordsAtPos(VY, VY == lY.from ? 2 : -2);
              CY && oY && (HY = Math.min(CY.top, oY.top, HY), qY = Math.max(CY.bottom, oY.bottom, qY), pY == yQ.LTR ? BY.push(vY && bY ? ZY : CY.left, vY && yY ? fY : oY.right) : BY.push(!vY && yY ? ZY : oY.left, !vY && bY ? fY : CY.right))
            }
            let yY = null !== QY && void 0 !== QY ? QY : lY.from,
              pY = null !== bY && void 0 !== bY ? bY : lY.to;
            for (let vY of YY.sHY)
              if (vY.to > yY && vY.from < pY)
                for (let lY = Math.max(vY.from, yY), HY = Math.min(vY.to, pY);;) {
                  let vY = YY.state.doc.lineAt(lY);
                  for (let qY of YY.bidiSpans(vY)) {
                    let YY = qY.from + vY.from,
                      BY = qY.to + vY.from;
                    if (YY >= HY) break;
                    BY > lY && VY(Math.max(YY, lY), null == QY && YY <= yY, Math.min(BY, HY), null == bY && BY >= pY, qY.dir)
                  }
                  if (lY = vY.to + 1, lY >= HY) break
                }
            return 0 == BY.length && VY(yY, null == QY, pY, null == bY, YY.textDirection), {
              top: HY,
              bottom: qY,
              horizontal: BY
            }
          }

          function GY(YY, QY) {
            let bY = BY.top + (QY ? YY.top : YY.bottom);
            return {
              top: bY,
              bottom: bY,
              horizontal: []
            }
          }
        }(YY, QY, bY)
      }
    }

    function sH(YY) {
      let QY = YY.scrollDOM.getBoundingClientRect();
      return {
        left: (YY.textDirection == yQ.LTR ? QY.left : QY.right - YY.scrollDOM.clientWidth * YY.scaleX) - YY.scrollDOM.scrollLeft * YY.scaleX,
        top: QY.top - YY.scrollDOM.scrollTop * YY.scaleY
      }
    }

    function nH(YY, QY, bY, lY) {
      let HY = YY.coordsAtPos(QY, 2 * bY);
      if (!HY) return lY;
      let vY = YY.dom.getBoundingClientRect(),
        qY = (HY.top + HY.bottom) / 2,
        BY = YY.posAtCoords({
          x: vY.left + 1,
          y: qY
        }),
        VY = YY.posAtCoords({
          x: vY.right - 1,
          y: qY
        });
      return null == BY || null == VY ? lY : {
        from: Math.max(lY.from, Math.min(BY, VY)),
        to: Math.min(lY.to, Math.max(BY, VY))
      }
    }
    class MH {
      constructor(YY, QY) {
        this.view = YY, this.layer = QY, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = YY.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), QY.above && this.dom.classList.add("cm-layer-above"), QY.class && this.dom.classList.add(QY.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(YY.state), YY.requestMeasure(this.measureReq), QY.mount && QY.mount(this.dom, YY)
      }
      update(YY) {
        YY.startState.facet(aH) != YY.state.facet(aH) && this.setOrder(YY.state), (this.layer.update(YY, this.dom) || YY.geometryChanged) && (this.scale(), YY.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(YY) {
        !1 !== this.layer.updateOnDocViewUpdate && YY.requestMeasure(this.measureReq)
      }
      setOrder(YY) {
        let QY = 0,
          bY = YY.facet(aH);
        for (; QY < bY.length && bY[QY] != this.layer;) QY++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - QY)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: YY,
          scaleY: QY
        } = this.view;
        YY == this.scaleX && QY == this.scaleY || (this.scaleX = YY, this.scaleY = QY, this.dom.style.transform = `scale(${1/YY}, ${1/QY})`)
      }
      draw(YY) {
        if (YY.length != this.drawn.length || YY.some(((YY, QY) => {
            return bY = YY, lY = this.drawn[QY], !(bY.constructor == lY.constructor && bY.eq(lY));
            var bY, lY
          }))) {
          let QY = this.dom.firstChild,
            bY = 0;
          for (let lY of YY) lY.update && QY && lY.constructor && this.drawn[bY].constructor && lY.update(QY, this.drawn[bY]) ? (QY = QY.nextSibling, bY++) : this.dom.insertBefore(lY.draw(), QY);
          for (; QY;) {
            let YY = QY.nextSibling;
            QY.remove(), QY = YY
          }
          this.drawn = YY, mY.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const aH = lY.r.define();

    function XH(YY) {
      return [RQ.define((QY => new MH(QY, YY))), aH.of(YY)]
    }
    const TH = lY.r.define({
      combine: YY => (0, lY.T)(YY, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (YY, QY) => Math.min(YY, QY),
        drawRangeCursor: (YY, QY) => YY || QY
      })
    });

    function RH() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [TH.of(YY), JH, Yv, Qv, UQ.of(!0)]
    }

    function SH(YY) {
      return YY.startState.facet(TH) != YY.state.facet(TH)
    }
    const JH = XH({
      above: !0,
      markers(YY) {
        let {
          state: QY
        } = YY, bY = QY.facet(TH), HY = [];
        for (let vY of QY.selection.TZ) {
          let qY = vY == QY.selection.main;
          if (vY.empty || bY.drawRangeCursor && !(qY && mY.ios && bY.iosSelectionHandles)) {
            let QY = qY ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              bY = vY.empty ? vY : lY.k.cursor(vY.head, vY.assoc);
            for (let lY of IH.forRange(YY, QY, bY)) HY.push(lY)
          }
        }
        return HY
      },
      update(YY, QY) {
        YY.transactions.some((YY => YY.selection)) && (QY.style.animationName = "cm-blink" == QY.style.animationName ? "cm-blink2" : "cm-blink");
        let bY = SH(YY);
        return bY && kH(YY.state, QY), YY.docChanged || YY.selectionSet || bY
      },
      mount(YY, QY) {
        kH(QY.state, YY)
      },
      class: "cm-cursorLayer"
    });

    function kH(YY, QY) {
      QY.style.animationDuration = YY.facet(TH).cursorBlinkRate + "ms"
    }
    const Yv = XH({
        above: !1,
        markers(YY) {
          let QY = [],
            {
              main: bY,
              TZ: HY
            } = YY.state.selection;
          for (let lY of HY)
            if (!lY.empty)
              for (let bY of IH.forRange(YY, "cm-selectionBackground", lY)) QY.push(bY);
          if (mY.ios && !bY.empty && YY.state.facet(TH).iosSelectionHandles) {
            for (let HY of IH.forRange(YY, "cm-selectionHandle cm-selectionHandle-start", lY.k.cursor(bY.from, 1))) QY.push(HY);
            for (let HY of IH.forRange(YY, "cm-selectionHandle cm-selectionHandle-end", lY.k.cursor(bY.to, 1))) QY.push(HY)
          }
          return QY
        },
        update: (YY, QY) => YY.docChanged || YY.selectionSet || YY.viewportChanged || SH(YY),
        class: "cm-selectionLayer"
      }),
      Qv = lY.v.highest(rH.theme({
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
      bv = lY.F.define({
        map: (YY, QY) => null == YY ? null : QY.mapPos(YY)
      }),
      lv = lY.G.define({
        create: () => null,
        update: (YY, QY) => (null != YY && (YY = QY.changes.mapPos(YY)), QY.effects.reduce(((YY, QY) => QY.is(bv) ? QY.value : YY), YY))
      }),
      Hv = RQ.fromClass(class {
        constructor(YY) {
          this.view = YY, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(YY) {
          var QY;
          let bY = YY.state.field(lv);
          null == bY ? null != this.cursor && (null === (QY = this.cursor) || void 0 === QY || QY.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (YY.startState.field(lv) != bY || YY.docChanged || YY.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: YY
          } = this, QY = YY.state.field(lv), bY = null != QY && YY.coordsAtPos(QY);
          if (!bY) return null;
          let lY = YY.scrollDOM.getBoundingClientRect();
          return {
            left: bY.left - lY.left + YY.scrollDOM.scrollLeft * YY.scaleX,
            top: bY.top - lY.top + YY.scrollDOM.scrollTop * YY.scaleY,
            height: bY.bottom - bY.top
          }
        }
        drawCursor(YY) {
          if (this.cursor) {
            let {
              scaleX: QY,
              scaleY: bY
            } = this.view;
            YY ? (this.cursor.style.left = YY.left / QY + "px", this.cursor.style.top = YY.top / bY + "px", this.cursor.style.height = YY.height / bY + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(YY) {
          this.view.state.field(lv) != YY && this.view.dispatch({
            effects: bv.of(YY)
          })
        }
      }, {
        eventObservers: {
          dragover(YY) {
            this.setDropPos(this.view.posAtCoords({
              x: YY.clientX,
              y: YY.clientY
            }))
          },
          dragleave(YY) {
            YY.target != this.view.contentDOM && this.view.contentDOM.contains(YY.relatedTarget) || this.setDropPos(null)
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
      return [lv, Hv]
    }

    function qv(YY, QY, bY, lY, HY) {
      QY.lastIndex = 0;
      for (let vY, qY = YY.iterRange(bY, lY), BY = bY; !qY.next().done; BY += qY.value.length)
        if (!qY.lineBreak)
          for (; vY = QY.exec(qY.value);) HY(BY + vY.index, vY)
    }
    class Bv {
      constructor(YY) {
        const {
          regexp: QY,
          decoration: bY,
          decorate: lY,
          boundary: HY,
          maxLength: vY = 1e3
        } = YY;
        if (!QY.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = QY, lY) this.addMatch = (YY, QY, bY, HY) => lY(HY, bY, bY + YY[0].length, YY, QY);
        else if ("function" == typeof bY) this.addMatch = (YY, QY, lY, HY) => {
          let vY = bY(YY, QY, lY);
          vY && HY(lY, lY + YY[0].length, vY)
        };
        else {
          if (!bY) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (YY, QY, lY, HY) => HY(lY, lY + YY[0].length, bY)
        }
        this.boundary = HY, this.maxLength = vY
      }
      createDeco(YY) {
        let QY = new lY.y,
          bY = QY.add.bind(QY);
        for (let {
            from: lY,
            to: HY
          }
          of
          function(YY, QY) {
            let bY = YY.sHY;
            if (1 == bY.length && bY[0].from == YY.viewport.from && bY[0].to == YY.viewport.to) return bY;
            let lY = [];
            for (let {
                from: HY,
                to: vY
              }
              of bY) HY = Math.max(YY.state.doc.lineAt(HY).from, HY - QY), vY = Math.min(YY.state.doc.lineAt(vY).to, vY + QY), lY.length && lY[lY.length - 1].to >= HY ? lY[lY.length - 1].to = vY : lY.push({
              from: HY,
              to: vY
            });
            return lY
          }(YY, this.maxLength)) qv(YY.state.doc, this.regexp, lY, HY, ((QY, lY) => this.addMatch(lY, YY, QY, bY)));
        return QY.finish()
      }
      updateDeco(YY, QY) {
        let bY = 1e9,
          lY = -1;
        return YY.docChanged && YY.changes.iterChanges(((QY, HY, vY, qY) => {
          qY >= YY.view.viewport.from && vY <= YY.view.viewport.to && (bY = Math.min(vY, bY), lY = Math.max(qY, lY))
        })), YY.viewportMoved || lY - bY > 1e3 ? this.createDeco(YY.view) : lY > -1 ? this.updateRange(YY.view, QY.map(YY.changes), bY, lY) : QY
      }
      updateRange(YY, QY, bY, lY) {
        for (let HY of YY.sHY) {
          let vY = Math.max(HY.from, bY),
            qY = Math.min(HY.to, lY);
          if (qY >= vY) {
            let bY = YY.state.doc.lineAt(vY),
              lY = bY.to < qY ? YY.state.doc.lineAt(qY) : bY,
              BY = Math.max(HY.from, bY.from),
              VY = Math.min(HY.to, lY.to);
            if (this.boundary) {
              for (; vY > bY.from; vY--)
                if (this.boundary.test(bY.text[vY - 1 - bY.from])) {
                  BY = vY;
                  break
                } for (; qY < lY.to; qY++)
                if (this.boundary.test(lY.text[qY - lY.from])) {
                  VY = qY;
                  break
                }
            }
            let yY, pY = [],
              ZY = (YY, QY, bY) => pY.push(bY.range(YY, QY));
            if (bY == lY)
              for (this.regexp.lastIndex = BY - bY.from;
                (yY = this.regexp.exec(bY.text)) && yY.index < VY - bY.from;) this.addMatch(yY, YY, yY.index + bY.from, ZY);
            else qv(YY.state.doc, this.regexp, BY, VY, ((QY, bY) => this.addMatch(bY, YY, QY, ZY)));
            QY = QY.update({
              filterFrom: BY,
              filterTo: VY,
              filter: (YY, QY) => YY < BY || QY > VY,
              add: pY
            })
          }
        }
        return QY
      }
    }
    const Vv = null != /x/.unicode ? "gu" : "g",
      yv = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Vv),
      pv = {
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
    let Zv = null;
    const fv = lY.r.define({
      combine(YY) {
        let QY = (0, lY.T)(YY, {
          render: null,
          specialChars: yv,
          addSpecialChars: null
        });
        return (QY.replaceTabs = ! function() {
          var YY;
          if (null == Zv && "undefined" != typeof document && document.body) {
            let QY = document.body.style;
            Zv = null != (null !== (YY = QY.tabSize) && void 0 !== YY ? YY : QY.MozTabSize)
          }
          return Zv || !1
        }()) && (QY.specialChars = new RegExp("\t|" + QY.specialChars.source, Vv)), QY.addSpecialChars && (QY.specialChars = new RegExp(QY.specialChars.source + "|" + QY.addSpecialChars.source, Vv)), QY
      }
    });

    function Cv() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [fv.of(YY), ov || (ov = RQ.fromClass(class {
        constructor(YY) {
          this.view = YY, this.cl = gY.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(YY.state.facet(fv)), this.cl = this.decorator.createDeco(YY)
        }
        makeDecorator(YY) {
          return new Bv({
            regexp: YY.specialChars,
            decoration: (QY, bY, HY) => {
              let {
                doc: vY
              } = bY.state, qY = (0, lY.O)(QY[0], 0);
              if (9 == qY) {
                let YY = vY.lineAt(HY),
                  QY = bY.state.tabSize,
                  qY = (0, lY.W)(YY.text, QY, HY - YY.from);
                return gY.replace({
                  widget: new xv((QY - qY % QY) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[qY] || (this.decorationCache[qY] = gY.replace({
                widget: new Fv(YY, qY)
              }))
            },
            boundary: YY.replaceTabs ? void 0 : /[^]/
          })
        }
        update(YY) {
          let QY = YY.state.facet(fv);
          YY.startState.facet(fv) != QY ? (this.decorator = this.makeDecorator(QY), this.cl = this.decorator.createDeco(YY.view)) : this.cl = this.decorator.updateDeco(YY, this.cl)
        }
      }, {
        cl: YY => YY.cl
      }))]
    }
    let ov = null;
    class Fv extends wY {
      constructor(YY, QY) {
        super(), this.options = YY, this.code = QY
      }
      eq(YY) {
        return YY.code == this.code
      }
      toDOM(YY) {
        let QY = function(YY) {
            return YY >= 32 ? "\u2022" : 10 == YY ? "\u2424" : String.fromCharCode(9216 + YY)
          }(this.code),
          bY = YY.state.phrase("Control character") + " " + (pv[this.code] || "0x" + this.code.toString(16)),
          lY = this.options.render && this.options.render(this.code, bY, QY);
        if (lY) return lY;
        let HY = document.createElement("span");
        return HY.textContent = QY, HY.title = bY, HY.setAttribute("aria-label", bY), HY.className = "cm-specialChar", HY
      }
      ignoreEvent() {
        return !1
      }
    }
    class xv extends wY {
      constructor(YY) {
        super(), this.width = YY
      }
      eq(YY) {
        return YY.width == this.width
      }
      toDOM() {
        let YY = document.createElement("span");
        return YY.textContent = "\t", YY.className = "cm-tab", YY.style.width = this.width + "px", YY
      }
      ignoreEvent() {
        return !1
      }
    }

    function Kv() {
      return Dv
    }
    const ev = gY.line({
        class: "cm-activeLine"
      }),
      Dv = RQ.fromClass(class {
        constructor(YY) {
          this.cl = this.getDeco(YY)
        }
        update(YY) {
          (YY.docChanged || YY.selectionSet) && (this.cl = this.getDeco(YY.view))
        }
        getDeco(YY) {
          let QY = -1,
            bY = [];
          for (let lY of YY.state.selection.TZ) {
            let HY = YY.lineBlockAt(lY.head);
            HY.from > QY && (bY.push(ev.range(HY.from)), QY = HY.from)
          }
          return gY.set(bY)
        }
      }, {
        cl: YY => YY.cl
      });
    class Gv extends wY {
      constructor(YY) {
        super(), this.content = YY
      }
      toDOM(YY) {
        let QY = document.createElement("span");
        return QY.className = "cm-placeholder", QY.style.pointerEvents = "none", QY.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(YY) : this.content.cloneNode(!0)), QY.setAttribute("aria-hidden", "true"), QY
      }
      coordsAt(YY) {
        let QY = YY.firstChild ? IY(YY.firstChild) : [];
        if (!QY.length) return null;
        let bY = window.getComputedStyle(YY.parentNode),
          lY = TY(QY[0], "rtl" != bY.direction),
          HY = parseInt(bY.lineHeight);
        return lY.bottom - lY.top > 1.5 * HY ? {
          left: lY.left,
          right: lY.right,
          top: lY.top,
          bottom: lY.top + HY
        } : lY
      }
      ignoreEvent() {
        return !1
      }
    }

    function Av(YY) {
      let QY = RQ.fromClass(class {
        constructor(QY) {
          this.view = QY, this.placeholder = YY ? gY.set([gY.widget({
            widget: new Gv(YY),
            side: 1
          }).range(0)]) : gY.none
        }
        get cl() {
          return this.view.state.doc.length ? gY.none : this.placeholder
        }
      }, {
        cl: YY => YY.cl
      });
      return "string" == typeof YY ? [QY, rH.contentAttributes.of({
        "aria-placeholder": YY
      })] : QY
    }
    const Lv = 2e3;

    function mv(YY, QY) {
      let bY = YY.posAtCoords({
          x: QY.clientX,
          y: QY.clientY
        }, !1),
        HY = YY.state.doc.lineAt(bY),
        vY = bY - HY.from,
        qY = vY > Lv ? -1 : vY == HY.length ? function(YY, QY) {
          let bY = YY.coordsAtPos(YY.viewport.from);
          return bY ? Math.round(Math.abs((bY.left - QY) / YY.defaultCharacterWidth)) : -1
        }(YY, QY.clientX) : (0, lY.W)(HY.text, YY.state.tabSize, bY - HY.from);
      return {
        line: HY.number,
        col: qY,
        off: vY
      }
    }

    function Pv(YY, QY) {
      let bY = mv(YY, QY),
        HY = YY.state.selection;
      return bY ? {
        update(YY) {
          if (YY.docChanged) {
            let QY = YY.changes.mapPos(YY.startState.doc.line(bY.line).from),
              lY = YY.state.doc.lineAt(QY);
            bY = {
              line: lY.number,
              col: bY.col,
              off: Math.min(bY.off, lY.length)
            }, HY = HY.map(YY.changes)
          }
        },
        get(QY, vY, qY) {
          let BY = mv(YY, QY);
          if (!BY) return HY;
          let VY = function(YY, QY, bY) {
            let HY = Math.min(QY.line, bY.line),
              vY = Math.max(QY.line, bY.line),
              qY = [];
            if (QY.off > Lv || bY.off > Lv || QY.col < 0 || bY.col < 0) {
              let BY = Math.min(QY.off, bY.off),
                VY = Math.max(QY.off, bY.off);
              for (let QY = HY; QY <= vY; QY++) {
                let bY = YY.doc.line(QY);
                bY.length <= VY && qY.push(lY.k.range(bY.from + BY, bY.to + VY))
              }
            } else {
              let BY = Math.min(QY.col, bY.col),
                VY = Math.max(QY.col, bY.col);
              for (let QY = HY; QY <= vY; QY++) {
                let bY = YY.doc.line(QY),
                  HY = (0, lY.Z)(bY.text, BY, YY.tabSize, !0);
                if (HY < 0) qY.push(lY.k.cursor(bY.to));
                else {
                  let QY = (0, lY.Z)(bY.text, VY, YY.tabSize);
                  qY.push(lY.k.range(bY.from + HY, bY.from + QY))
                }
              }
            }
            return qY
          }(YY.state, bY, BY);
          return VY.length ? qY ? lY.k.create(VY.concat(HY.TZ)) : lY.k.create(VY) : HY
        }
      } : null
    }

    function rv(YY) {
      let QY = (null === YY || void 0 === YY ? void 0 : YY.eventFilter) || (YY => YY.altKey && 0 == YY.button);
      return rH.mouseSelectionStyle.of(((YY, bY) => QY(bY) ? Pv(YY, bY) : null))
    }
    const jv = {
        Alt: [18, YY => !!YY.altKey],
        Control: [17, YY => !!YY.ctrlKey],
        Shift: [16, YY => !!YY.shiftKey],
        Meta: [91, YY => !!YY.metaKey]
      },
      cv = {
        style: "cursor: crosshair"
      };

    function hv() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [QY, bY] = jv[YY.key || "Alt"],
        lY = RQ.fromClass(class {
          constructor(YY) {
            this.view = YY, this.isDown = !1
          }
          set(YY) {
            this.isDown != YY && (this.isDown = YY, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(YY) {
              this.set(YY.keyCode == QY || bY(YY))
            },
            keyup(YY) {
              YY.keyCode != QY && bY(YY) || this.set(!1)
            },
            mousemove(YY) {
              this.set(bY(YY))
            }
          }
        });
      return [lY, rH.contentAttributes.of((YY => {
        var QY;
        return (null === (QY = YY.plugin(lY)) || void 0 === QY ? void 0 : QY.isDown) ? cv : null
      }))]
    }
    const wv = "-10000px";
    class dv {
      constructor(YY, QY, bY, lY) {
        this.facet = QY, this.createTooltipView = bY, this.removeTooltipView = lY, this.input = YY.state.facet(QY), this.tooltips = this.input.filter((YY => YY));
        let HY = null;
        this.tooltipViews = this.tooltips.map((YY => HY = bY(YY, HY)))
      }
      update(YY, QY) {
        var bY;
        let lY = YY.state.facet(this.facet),
          HY = lY.filter((YY => YY));
        if (lY === this.input) {
          for (let QY of this.tooltipViews) QY.update && QY.update(YY);
          return !1
        }
        let vY = [],
          qY = QY ? [] : null;
        for (let BY = 0; BY < HY.length; BY++) {
          let bY = HY[BY],
            lY = -1;
          if (bY) {
            for (let YY = 0; YY < this.tooltips.length; YY++) {
              let QY = this.tooltips[YY];
              QY && QY.create == bY.create && (lY = YY)
            }
            if (lY < 0) vY[BY] = this.createTooltipView(bY, BY ? vY[BY - 1] : null), qY && (qY[BY] = !!bY.above);
            else {
              let bY = vY[BY] = this.tooltipViews[lY];
              qY && (qY[BY] = QY[lY]), bY.update && bY.update(YY)
            }
          }
        }
        for (let BY of this.tooltipViews) vY.indexOf(BY) < 0 && (this.removeTooltipView(BY), null === (bY = BY.destroy) || void 0 === bY || bY.call(BY));
        return QY && (qY.forEach(((YY, bY) => QY[bY] = YY)), QY.length = qY.length), this.input = lY, this.tooltips = HY, this.tooltipViews = vY, !0
      }
    }

    function gv(YY) {
      let QY = YY.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: QY.clientHeight,
        right: QY.clientWidth
      }
    }
    const zv = lY.r.define({
        combine: YY => {
          var QY, bY, lY;
          return {
            position: mY.ios ? "absolute" : (null === (QY = YY.find((YY => YY.position))) || void 0 === QY ? void 0 : QY.position) || "fixed",
            parent: (null === (bY = YY.find((YY => YY.parent))) || void 0 === bY ? void 0 : bY.parent) || null,
            tooltipSpace: (null === (lY = YY.find((YY => YY.tooltipSpace))) || void 0 === lY ? void 0 : lY.tooltipSpace) || gv
          }
        }
      }),
      iv = new WeakMap,
      uv = RQ.fromClass(class {
        constructor(YY) {
          this.view = YY, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let QY = YY.state.facet(zv);
          this.position = QY.position, this.parent = QY.parent, this.classes = YY.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new dv(YY, Ev, ((YY, QY) => this.createTooltip(YY, QY)), (YY => {
            this.resizeObserver && this.resizeObserver.unobserve(YY.dom), YY.dom.remove()
          })), this.above = this.manager.tooltips.map((YY => !!YY.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((YY => {
            Date.now() > this.lastTransaction - 50 && YY.length > 0 && YY[YY.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), YY.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let YY of this.manager.tooltipViews) this.intersectionObserver.observe(YY.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(YY) {
          YY.transactions.length && (this.lastTransaction = Date.now());
          let QY = this.manager.update(YY, this.above);
          QY && this.observeIntersection();
          let bY = QY || YY.geometryChanged,
            lY = YY.state.facet(zv);
          if (lY.position != this.position && !this.madeAbsolute) {
            this.position = lY.position;
            for (let YY of this.manager.tooltipViews) YY.dom.style.position = this.position;
            bY = !0
          }
          if (lY.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = lY.parent, this.createContainer();
            for (let YY of this.manager.tooltipViews) this.container.appendChild(YY.dom);
            bY = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          bY && this.maybeMeasure()
        }
        createTooltip(YY, QY) {
          let bY = YY.create(this.view),
            lY = QY ? QY.dom : null;
          if (bY.dom.classList.add("cm-tooltip"), YY.arrow && !bY.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let YY = document.createElement("div");
            YY.className = "cm-tooltip-arrow", bY.dom.appendChild(YY)
          }
          return bY.dom.style.position = this.position, bY.dom.style.top = wv, bY.dom.style.left = "0px", this.container.insertBefore(bY.dom, lY), bY.mount && bY.mount(this.view), this.resizeObserver && this.resizeObserver.observe(bY.dom), bY
        }
        destroy() {
          var YY, QY, bY;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let lY of this.manager.tooltipViews) lY.dom.remove(), null === (YY = lY.destroy) || void 0 === YY || YY.call(lY);
          this.parent && this.container.remove(), null === (QY = this.resizeObserver) || void 0 === QY || QY.disconnect(), null === (bY = this.intersectionObserver) || void 0 === bY || bY.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let YY = 1,
            QY = 1,
            bY = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: YY
            } = this.manager.tooltipViews[0];
            if (mY.safari) {
              let QY = YY.getBoundingClientRect();
              bY = Math.abs(QY.top + 1e4) > 1 || Math.abs(QY.left) > 1
            } else bY = !!YY.offsetParent && YY.offsetParent != this.container.ownerDocument.body
          }
          if (bY || "absolute" == this.position)
            if (this.parent) {
              let bY = this.parent.getBoundingClientRect();
              bY.width && bY.height && (YY = bY.width / this.parent.offsetWidth, QY = bY.height / this.parent.offsetHeight)
            } else({
              scaleX: YY,
              scaleY: QY
            } = this.view.viewState);
          let lY = this.view.scrollDOM.getBoundingClientRect(),
            HY = Bb(this.view);
          return {
            visible: {
              left: lY.left + HY.left,
              top: lY.top + HY.top,
              right: lY.right - HY.right,
              bottom: lY.bottom - HY.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((YY, QY) => {
              let bY = this.manager.tooltipViews[QY];
              return bY.getCoords ? bY.getCoords(YY.pos) : this.view.coordsAtPos(YY.pos)
            })),
            size: this.manager.tooltipViews.map((YY => {
              let {
                dom: QY
              } = YY;
              return QY.getBoundingClientRect()
            })),
            space: this.view.state.facet(zv).tooltipSpace(this.view),
            scaleX: YY,
            scaleY: QY,
            makeAbsolute: bY
          }
        }
        writeMeasure(YY) {
          var QY;
          if (YY.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let YY of this.manager.tooltipViews) YY.dom.style.position = "absolute"
          }
          let {
            visible: bY,
            space: lY,
            scaleX: HY,
            scaleY: vY
          } = YY, qY = [];
          for (let BY = 0; BY < this.manager.tooltips.length; BY++) {
            let VY = this.manager.tooltips[BY],
              yY = this.manager.tooltipViews[BY],
              {
                dom: pY
              } = yY,
              ZY = YY.pos[BY],
              fY = YY.size[BY];
            if (!ZY || !1 !== VY.clip && (ZY.bottom <= Math.max(bY.top, lY.top) || ZY.top >= Math.min(bY.bottom, lY.bottom) || ZY.right < Math.max(bY.left, lY.left) - .1 || ZY.left > Math.min(bY.right, lY.right) + .1)) {
              pY.style.top = wv;
              continue
            }
            let CY = VY.arrow ? yY.dom.querySelector(".cm-tooltip-arrow") : null,
              oY = CY ? 7 : 0,
              FY = fY.right - fY.left,
              xY = null !== (QY = iv.get(yY)) && void 0 !== QY ? QY : fY.bottom - fY.top,
              KY = yY.offset || tv,
              eY = this.view.textDirection == yQ.LTR,
              DY = fY.width > lY.right - lY.left ? eY ? lY.left : lY.right - fY.width : eY ? Math.max(lY.left, Math.min(ZY.left - (CY ? 14 : 0) + KY.x, lY.right - FY)) : Math.min(Math.max(lY.left, ZY.left - FY + (CY ? 14 : 0) - KY.x), lY.right - FY),
              GY = this.above[BY];
            !VY.strictSide && (GY ? ZY.top - xY - oY - KY.y < lY.top : ZY.bottom + xY + oY + KY.y > lY.bottom) && GY == lY.bottom - ZY.bottom > ZY.top - lY.top && (GY = this.above[BY] = !GY);
            let AY = (GY ? ZY.top - lY.top : lY.bottom - ZY.bottom) - oY;
            if (AY < xY && !1 !== yY.resize) {
              if (AY < this.view.defaultLineHeight) {
                pY.style.top = wv;
                continue
              }
              iv.set(yY, xY), pY.style.height = (xY = AY) / vY + "px"
            } else pY.style.height && (pY.style.height = "");
            let LY = GY ? ZY.top - xY - oY - KY.y : ZY.bottom + oY + KY.y,
              mY = DY + FY;
            if (!0 !== yY.overlap)
              for (let YY of qY) YY.left < mY && YY.right > DY && YY.top < LY + xY && YY.bottom > LY && (LY = GY ? YY.top - xY - 2 - oY : YY.bottom + oY + 2);
            if ("absolute" == this.position ? (pY.style.top = (LY - YY.parent.top) / vY + "px", Ov(pY, (DY - YY.parent.left) / HY)) : (pY.style.top = LY / vY + "px", Ov(pY, DY / HY)), CY) {
              let YY = ZY.left + (eY ? KY.x : -KY.x) - (DY + 14 - 7);
              CY.style.left = YY / HY + "px"
            }!0 !== yY.overlap && qY.push({
              left: DY,
              top: LY,
              right: mY,
              bottom: LY + xY
            }), pY.classList.toggle("cm-tooltip-above", GY), pY.classList.toggle("cm-tooltip-below", !GY), yY.positioned && yY.positioned(YY.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let YY of this.manager.tooltipViews) YY.dom.style.top = wv
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Ov(YY, QY) {
      let bY = parseInt(YY.style.left, 10);
      (isNaN(bY) || Math.abs(QY - bY) > 1) && (YY.style.left = QY + "px")
    }
    const Wv = rH.baseTheme({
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
      tv = {
        x: 0,
        y: 0
      },
      Ev = lY.r.define({
        enables: [uv, Wv]
      }),
      Uv = lY.r.define({
        combine: YY => YY.reduce(((YY, QY) => YY.concat(QY)), [])
      });
    class Nv {
      static create(YY) {
        return new Nv(YY)
      }
      constructor(YY) {
        this.view = YY, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new dv(YY, Uv, ((YY, QY) => this.createHostedView(YY, QY)), (YY => YY.dom.remove()))
      }
      createHostedView(YY, QY) {
        let bY = YY.create(this.view);
        return bY.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(bY.dom, QY ? QY.dom.nextSibling : this.dom.firstChild), this.mounted && bY.mount && bY.mount(this.view), bY
      }
      mount(YY) {
        for (let QY of this.manager.tooltipViews) QY.mount && QY.mount(YY);
        this.mounted = !0
      }
      positioned(YY) {
        for (let QY of this.manager.tooltipViews) QY.positioned && QY.positioned(YY)
      }
      update(YY) {
        this.manager.update(YY)
      }
      destroy() {
        var YY;
        for (let QY of this.manager.tooltipViews) null === (YY = QY.destroy) || void 0 === YY || YY.call(QY)
      }
      passProp(YY) {
        let QY;
        for (let bY of this.manager.tooltipViews) {
          let lY = bY[YY];
          if (void 0 !== lY)
            if (void 0 === QY) QY = lY;
            else if (QY !== lY) return
        }
        return QY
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
    const Iv = Ev.compute([Uv], (YY => {
      let QY = YY.facet(Uv);
      return 0 === QY.length ? null : {
        pos: Math.min(...QY.map((YY => YY.pos))),
        end: Math.max(...QY.map((YY => {
          var QY;
          return null !== (QY = YY.end) && void 0 !== QY ? QY : YY.pos
        }))),
        create: Nv.create,
        above: QY[0].above,
        arrow: QY.some((YY => YY.arrow))
      }
    }));
    class sv {
      constructor(YY, QY, bY, lY, HY) {
        this.view = YY, this.source = QY, this.field = bY, this.setHover = lY, this.hoverTime = HY, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: YY.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), YY.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), YY.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let YY = Date.now() - this.lastMove.time;
        YY < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - YY) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: YY,
          lastMove: QY
        } = this, bY = YY.docView.tile.nearest(QY.target);
        if (!bY) return;
        let lY, HY = 1;
        if (bY.isWidget()) lY = bY.posAtStart;
        else {
          if (lY = YY.posAtCoords(QY), null == lY) return;
          let bY = YY.coordsAtPos(lY);
          if (!bY || QY.y < bY.top || QY.y > bY.bottom || QY.x < bY.left - YY.defaultCharacterWidth || QY.x > bY.right + YY.defaultCharacterWidth) return;
          let vY = YY.bidiSpans(YY.state.doc.lineAt(lY)).find((YY => YY.from <= lY && YY.to >= lY)),
            qY = vY && vY.dir == yQ.RTL ? -1 : 1;
          HY = QY.x < bY.left ? -qY : qY
        }
        let vY = this.source(YY, lY, HY);
        if (null === vY || void 0 === vY ? void 0 : vY.then) {
          let QY = this.pending = {
            pos: lY
          };
          vY.then((bY => {
            this.pending == QY && (this.pending = null, !bY || Array.isArray(bY) && !bY.length || YY.dispatch({
              effects: this.setHover.of(Array.isArray(bY) ? bY : [bY])
            }))
          }), (QY => MQ(YY.state, QY, "hover tooltip")))
        } else !vY || Array.isArray(vY) && !vY.length || YY.dispatch({
          effects: this.setHover.of(Array.isArray(vY) ? vY : [vY])
        })
      }
      get tooltip() {
        let YY = this.view.plugin(uv),
          QY = YY ? YY.manager.tooltips.findIndex((YY => YY.create == Nv.create)) : -1;
        return QY > -1 ? YY.manager.tooltipViews[QY] : null
      }
      mousemove(YY) {
        var QY, bY;
        this.lastMove = {
          x: YY.clientX,
          y: YY.clientY,
          target: YY.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: lY,
          tooltip: HY
        } = this;
        if (lY.length && HY && ! function(YY, QY) {
            let bY, {
              left: lY,
              right: HY,
              top: vY,
              bottom: qY
            } = YY.getBoundingClientRect();
            if (bY = YY.querySelector(".cm-tooltip-arrow")) {
              let YY = bY.getBoundingClientRect();
              vY = Math.min(YY.top, vY), qY = Math.max(YY.bottom, qY)
            }
            return QY.clientX >= lY - nv && QY.clientX <= HY + nv && QY.clientY >= vY - nv && QY.clientY <= qY + nv
          }(HY.dom, YY) || this.pending) {
          let {
            pos: HY
          } = lY[0] || this.pending, vY = null !== (bY = null === (QY = lY[0]) || void 0 === QY ? void 0 : QY.end) && void 0 !== bY ? bY : HY;
          (HY == vY ? this.view.posAtCoords(this.lastMove) == HY : function(YY, QY, bY, lY, HY) {
            let vY = YY.scrollDOM.getBoundingClientRect(),
              qY = YY.documentTop + YY.documentPadding.top + YY.contentHeight;
            if (vY.left > lY || vY.right < lY || vY.top > HY || Math.min(vY.bottom, qY) < HY) return !1;
            let BY = YY.posAtCoords({
              x: lY,
              y: HY
            }, !1);
            return BY >= QY && BY <= bY
          }(this.view, HY, vY, YY.clientX, YY.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(YY) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: QY
        } = this;
        if (QY.length) {
          let {
            tooltip: QY
          } = this;
          QY && QY.dom.contains(YY.relatedTarget) ? this.watchTooltipLeave(QY.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(YY) {
        let QY = bY => {
          YY.removeEventListener("mouseleave", QY), this.active.length && !this.view.dom.contains(bY.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        YY.addEventListener("mouseleave", QY)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const nv = 4;

    function Mv(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        bY = lY.F.define(),
        HY = lY.G.define({
          create: () => [],
          update(YY, HY) {
            if (YY.length && (QY.hideOnChange && (HY.docChanged || HY.selection) ? YY = [] : QY.hideOn && (YY = YY.filter((YY => !QY.hideOn(HY, YY)))), HY.docChanged)) {
              let QY = [];
              for (let bY of YY) {
                let YY = HY.changes.mapPos(bY.pos, -1, lY.t.TrackDel);
                if (null != YY) {
                  let lY = Object.assign(Object.create(null), bY);
                  lY.pos = YY, null != lY.end && (lY.end = HY.changes.mapPos(lY.end)), QY.push(lY)
                }
              }
              YY = QY
            }
            for (let QY of HY.effects) QY.is(bY) && (YY = QY.value), QY.is(Xv) && (YY = []);
            return YY
          },
          provide: YY => Uv.from(YY)
        });
      return {
        active: HY,
        extension: [HY, RQ.define((lY => new sv(lY, YY, HY, bY, QY.hoverTime || 300))), Iv]
      }
    }

    function av(YY, QY) {
      let bY = YY.plugin(uv);
      if (!bY) return null;
      let lY = bY.manager.tooltips.indexOf(QY);
      return lY < 0 ? null : bY.manager.tooltipViews[lY]
    }
    const Xv = lY.F.define();
    const Tv = lY.r.define({
      combine(YY) {
        let QY, bY;
        for (let lY of YY) QY = QY || lY.topContainer, bY = bY || lY.bottomContainer;
        return {
          topContainer: QY,
          bottomContainer: bY
        }
      }
    });

    function Rv(YY, QY) {
      let bY = YY.plugin(Sv),
        lY = bY ? bY.specs.indexOf(QY) : -1;
      return lY > -1 ? bY.panels[lY] : null
    }
    const Sv = RQ.fromClass(class {
      constructor(YY) {
        this.input = YY.state.facet(Yq), this.specs = this.input.filter((YY => YY)), this.panels = this.specs.map((QY => QY(YY)));
        let QY = YY.state.facet(Tv);
        this.top = new Jv(YY, !0, QY.topContainer), this.bottom = new Jv(YY, !1, QY.bottomContainer), this.top.sync(this.panels.filter((YY => YY.top))), this.bottom.sync(this.panels.filter((YY => !YY.top)));
        for (let bY of this.panels) bY.dom.classList.add("cm-panel"), bY.mount && bY.mount()
      }
      update(YY) {
        let QY = YY.state.facet(Tv);
        this.top.container != QY.topContainer && (this.top.sync([]), this.top = new Jv(YY.view, !0, QY.topContainer)), this.bottom.container != QY.bottomContainer && (this.bottom.sync([]), this.bottom = new Jv(YY.view, !1, QY.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let bY = YY.state.facet(Yq);
        if (bY != this.input) {
          let QY = bY.filter((YY => YY)),
            lY = [],
            HY = [],
            vY = [],
            qY = [];
          for (let bY of QY) {
            let QY, BY = this.specs.indexOf(bY);
            BY < 0 ? (QY = bY(YY.view), qY.push(QY)) : (QY = this.panels[BY], QY.update && QY.update(YY)), lY.push(QY), (QY.top ? HY : vY).push(QY)
          }
          this.specs = QY, this.panels = lY, this.top.sync(HY), this.bottom.sync(vY);
          for (let YY of qY) YY.dom.classList.add("cm-panel"), YY.mount && YY.mount()
        } else
          for (let lY of this.panels) lY.update && lY.update(YY)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: YY => rH.scrollMargins.of((QY => {
        let bY = QY.plugin(YY);
        return bY && {
          top: bY.top.scrollMargin(),
          bottom: bY.bottom.scrollMargin()
        }
      }))
    });
    class Jv {
      constructor(YY, QY, bY) {
        this.view = YY, this.top = QY, this.container = bY, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(YY) {
        for (let QY of this.panels) QY.destroy && YY.indexOf(QY) < 0 && QY.destroy();
        this.panels = YY, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let YY = this.container || this.view.dom;
          YY.insertBefore(this.dom, this.top ? YY.firstChild : null)
        }
        let YY = this.dom.firstChild;
        for (let QY of this.panels)
          if (QY.dom.parentNode == this.dom) {
            for (; YY != QY.dom;) YY = kv(YY);
            YY = YY.nextSibling
          } else this.dom.insertBefore(QY.dom, YY);
        for (; YY;) YY = kv(YY)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let YY of this.classes.split(" ")) YY && this.container.classList.remove(YY);
          for (let YY of (this.classes = this.view.themeClasses).split(" ")) YY && this.container.classList.add(YY)
        }
      }
    }

    function kv(YY) {
      let QY = YY.nextSibling;
      return YY.remove(), QY
    }
    const Yq = lY.r.define({
      enables: Sv
    });

    function Qq(YY, QY) {
      let bY, HY = new Promise((YY => bY = YY)),
        vY = YY => function(YY, QY, bY) {
          let lY = QY.content ? QY.content(YY, (() => qY(null))) : null;
          if (!lY) {
            if (lY = (0, ZY.b)("form"), QY.input) {
              let YY = (0, ZY.b)("input", QY.input);
              /^(text|password|number|email|tel|url)$/.test(YY.type) && YY.classList.add("cm-textfield"), YY.name || (YY.name = "input"), lY.appendChild((0, ZY.b)("label", (QY.label || "") + ": ", YY))
            } else lY.appendChild(document.createTextNode(QY.label || ""));
            lY.appendChild(document.createTextNode(" ")), lY.appendChild((0, ZY.b)("button", {
              class: "cm-button",
              type: "submit"
            }, QY.submitLabel || "OK"))
          }
          let HY = "FORM" == lY.nodeName ? [lY] : lY.querySelectorAll("form");
          for (let BY = 0; BY < HY.length; BY++) {
            let YY = HY[BY];
            YY.addEventListener("keydown", (QY => {
              27 == QY.keyCode ? (QY.preventDefault(), qY(null)) : 13 == QY.keyCode && (QY.preventDefault(), qY(YY))
            })), YY.addEventListener("submit", (QY => {
              QY.preventDefault(), qY(YY)
            }))
          }
          let vY = (0, ZY.b)("div", lY, (0, ZY.b)("button", {
            onclick: () => qY(null),
            "aria-label": YY.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          QY.class && (vY.className = QY.class);

          function qY(QY) {
            vY.contains(vY.ownerDocument.activeElement) && YY.focus(), bY(QY)
          }
          return vY.classList.add("cm-dialog"), {
            dom: vY,
            top: QY.top,
            mount: () => {
              if (QY.focus) {
                let YY;
                YY = "string" == typeof QY.focus ? lY.querySelector(QY.focus) : lY.querySelector("input") || lY.querySelector("button"), YY && "select" in YY ? YY.select() : YY && "focus" in YY && YY.focus()
              }
            }
          }
        }(YY, QY, bY);
      YY.state.field(bq, !1) ? YY.dispatch({
        effects: lq.of(vY)
      }) : YY.dispatch({
        effects: lY.F.appendConfig.of(bq.init((() => [vY])))
      });
      let qY = Hq.of(vY);
      return {
        close: qY,
        result: HY.then((QY => ((YY.win.queueMicrotask || (QY => YY.win.setTimeout(QY, 10)))((() => {
          YY.state.field(bq).indexOf(vY) > -1 && YY.dispatch({
            effects: qY
          })
        })), QY)))
      }
    }
    const bq = lY.G.define({
        create: () => [],
        update(YY, QY) {
          for (let bY of QY.effects) bY.is(lq) ? YY = [bY.value].concat(YY) : bY.is(Hq) && (YY = YY.filter((YY => YY != bY.value)));
          return YY
        },
        provide: YY => Yq.computeN([YY], (QY => QY.field(YY)))
      }),
      lq = lY.F.define(),
      Hq = lY.F.define();
    class vq extends lY.B {
      compare(YY) {
        return this == YY || this.constructor == YY.constructor && this.eq(YY)
      }
      eq(YY) {
        return !1
      }
      destroy(YY) {}
    }
    vq.prototype.elementClass = "", vq.prototype.toDOM = void 0, vq.prototype.mapMode = lY.t.TrackBefore, vq.prototype.startSide = vq.prototype.endSide = -1, vq.prototype.point = !0;
    const qq = lY.r.define(),
      Bq = lY.r.define(),
      Vq = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => lY.z.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      yq = lY.r.define();

    function pq(YY) {
      return [fq(), yq.of({
        ...Vq,
        ...YY
      })]
    }
    const Zq = lY.r.define({
      combine: YY => YY.some((YY => YY))
    });

    function fq(YY) {
      let QY = [Cq];
      return YY && !1 === YY.fixed && QY.push(Zq.of(!0)), QY
    }
    const Cq = RQ.fromClass(class {
      constructor(YY) {
        this.view = YY, this.domAfter = null, this.prevViewport = YY.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = YY.state.facet(yq).map((QY => new Kq(YY, QY))), this.fixed = !YY.state.facet(Zq);
        for (let QY of this.gutters) "after" == QY.config.side ? this.getDOMAfter().appendChild(QY.dom) : this.dom.appendChild(QY.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), YY.scrollDOM.insertBefore(this.dom, YY.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(YY) {
        if (this.updateGutters(YY)) {
          let QY = this.prevViewport,
            bY = YY.view.viewport,
            lY = Math.min(QY.to, bY.to) - Math.max(QY.from, bY.from);
          this.syncGutters(lY < .8 * (bY.to - bY.from))
        }
        if (YY.geometryChanged) {
          let YY = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = YY, this.domAfter && (this.domAfter.style.minHeight = YY)
        }
        this.view.state.facet(Zq) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = YY.view.viewport
      }
      syncGutters(YY) {
        let QY = this.dom.nextSibling;
        YY && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let bY = lY.z.iter(this.view.state.facet(qq), this.view.viewport.from),
          HY = [],
          vY = this.gutters.map((YY => new xq(YY, this.view.viewport, -this.view.documentPadding.top)));
        for (let lY of this.view.viewportLineBlocks)
          if (HY.length && (HY = []), Array.isArray(lY.type)) {
            let YY = !0;
            for (let QY of lY.type)
              if (QY.type == dY.Text && YY) {
                Fq(bY, HY, QY.from);
                for (let YY of vY) YY.line(this.view, QY, HY);
                YY = !1
              } else if (QY.widget)
              for (let YY of vY) YY.widget(this.view, QY)
          } else if (lY.type == dY.Text) {
          Fq(bY, HY, lY.from);
          for (let YY of vY) YY.line(this.view, lY, HY)
        } else if (lY.widget)
          for (let YY of vY) YY.widget(this.view, lY);
        for (let lY of vY) lY.finish();
        YY && (this.view.scrollDOM.insertBefore(this.dom, QY), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(YY) {
        let QY = YY.startState.facet(yq),
          bY = YY.state.facet(yq),
          HY = YY.docChanged || YY.heightChanged || YY.viewportChanged || !lY.z.eq(YY.startState.facet(qq), YY.state.facet(qq), YY.view.viewport.from, YY.view.viewport.to);
        if (QY == bY)
          for (let lY of this.gutters) lY.update(YY) && (HY = !0);
        else {
          HY = !0;
          let lY = [];
          for (let HY of bY) {
            let bY = QY.indexOf(HY);
            bY < 0 ? lY.push(new Kq(this.view, HY)) : (this.gutters[bY].update(YY), lY.push(this.gutters[bY]))
          }
          for (let YY of this.gutters) YY.dom.remove(), lY.indexOf(YY) < 0 && YY.destroy();
          for (let YY of lY) "after" == YY.config.side ? this.getDOMAfter().appendChild(YY.dom) : this.dom.appendChild(YY.dom);
          this.gutters = lY
        }
        return HY
      }
      destroy() {
        for (let YY of this.gutters) YY.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: YY => rH.scrollMargins.of((QY => {
        let bY = QY.plugin(YY);
        if (!bY || 0 == bY.gutters.length || !bY.fixed) return null;
        let lY = bY.dom.offsetWidth * QY.scaleX,
          HY = bY.domAfter ? bY.domAfter.offsetWidth * QY.scaleX : 0;
        return QY.textDirection == yQ.LTR ? {
          left: lY,
          right: HY
        } : {
          right: lY,
          left: HY
        }
      }))
    });

    function oq(YY) {
      return Array.isArray(YY) ? YY : [YY]
    }

    function Fq(YY, QY, bY) {
      for (; YY.value && YY.from <= bY;) YY.from == bY && QY.push(YY.value), YY.next()
    }
    class xq {
      constructor(YY, QY, bY) {
        this.gutter = YY, this.height = bY, this.i = 0, this.cursor = lY.z.iter(YY.markers, QY.from)
      }
      addElement(YY, QY, bY) {
        let {
          gutter: lY
        } = this, HY = (QY.top - this.height) / YY.scaleY, vY = QY.height / YY.scaleY;
        if (this.i == lY.elements.length) {
          let QY = new eq(YY, vY, HY, bY);
          lY.elements.push(QY), lY.dom.appendChild(QY.dom)
        } else lY.elements[this.i].update(YY, vY, HY, bY);
        this.height = QY.bottom, this.i++
      }
      line(YY, QY, bY) {
        let lY = [];
        Fq(this.cursor, lY, QY.from), bY.length && (lY = lY.concat(bY));
        let HY = this.gutter.config.lineMarker(YY, QY, lY);
        HY && lY.unshift(HY);
        let vY = this.gutter;
        (0 != lY.length || vY.config.renderEmptyElements) && this.addElement(YY, QY, lY)
      }
      widget(YY, QY) {
        let bY = this.gutter.config.widgetMarker(YY, QY.widget, QY),
          lY = bY ? [bY] : null;
        for (let HY of YY.state.facet(Bq)) {
          let bY = HY(YY, QY.widget, QY);
          bY && (lY || (lY = [])).push(bY)
        }
        lY && this.addElement(YY, QY, lY)
      }
      finish() {
        let YY = this.gutter;
        for (; YY.elements.length > this.i;) {
          let QY = YY.elements.pop();
          YY.dom.removeChild(QY.dom), QY.destroy()
        }
      }
    }
    class Kq {
      constructor(YY, QY) {
        this.view = YY, this.config = QY, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let bY in QY.domEventHandlers) this.dom.addEventListener(bY, (lY => {
          let HY, vY = lY.target;
          if (vY != this.dom && this.dom.contains(vY)) {
            for (; vY.parentNode != this.dom;) vY = vY.parentNode;
            let YY = vY.getBoundingClientRect();
            HY = (YY.top + YY.bottom) / 2
          } else HY = lY.clientY;
          let qY = YY.lineBlockAtHeight(HY - YY.documentTop);
          QY.domEventHandlers[bY](YY, qY, lY) && lY.preventDefault()
        }));
        this.markers = oq(QY.markers(YY)), QY.initialSpacer && (this.spacer = new eq(YY, 0, 0, [QY.initialSpacer(YY)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(YY) {
        let QY = this.markers;
        if (this.markers = oq(this.config.markers(YY.view)), this.spacer && this.config.updateSpacer) {
          let QY = this.config.updateSpacer(this.spacer.markers[0], YY);
          QY != this.spacer.markers[0] && this.spacer.update(YY.view, 0, 0, [QY])
        }
        let bY = YY.view.viewport;
        return !lY.z.eq(this.markers, QY, bY.from, bY.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(YY)
      }
      destroy() {
        for (let YY of this.elements) YY.destroy()
      }
    }
    class eq {
      constructor(YY, QY, bY, lY) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(YY, QY, bY, lY)
      }
      update(YY, QY, bY, lY) {
        this.height != QY && (this.height = QY, this.dom.style.height = QY + "px"), this.above != bY && (this.dom.style.marginTop = (this.above = bY) ? bY + "px" : ""),
          function(YY, QY) {
            if (YY.length != QY.length) return !1;
            for (let bY = 0; bY < YY.length; bY++)
              if (!YY[bY].compare(QY[bY])) return !1;
            return !0
          }(this.markers, lY) || this.setMarkers(YY, lY)
      }
      setMarkers(YY, QY) {
        let bY = "cm-gutterElement",
          lY = this.dom.firstChild;
        for (let HY = 0, vY = 0;;) {
          let qY = vY,
            BY = HY < QY.length ? QY[HY++] : null,
            VY = !1;
          if (BY) {
            let YY = BY.elementClass;
            YY && (bY += " " + YY);
            for (let QY = vY; QY < this.markers.length; QY++)
              if (this.markers[QY].compare(BY)) {
                qY = QY, VY = !0;
                break
              }
          } else qY = this.markers.length;
          for (; vY < qY;) {
            let YY = this.markers[vY++];
            if (YY.toDOM) {
              YY.destroy(lY);
              let QY = lY.nextSibling;
              lY.remove(), lY = QY
            }
          }
          if (!BY) break;
          BY.toDOM && (VY ? lY = lY.nextSibling : this.dom.insertBefore(BY.toDOM(YY), lY)), VY && vY++
        }
        this.dom.className = bY, this.markers = QY
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const Dq = lY.r.define(),
      Gq = lY.r.define(),
      Aq = lY.r.define({
        combine: YY => (0, lY.T)(YY, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(YY, QY) {
            let bY = Object.assign({}, YY);
            for (let lY in QY) {
              let YY = bY[lY],
                HY = QY[lY];
              bY[lY] = YY ? (QY, bY, lY) => YY(QY, bY, lY) || HY(QY, bY, lY) : HY
            }
            return bY
          }
        })
      });
    class Lq extends vq {
      constructor(YY) {
        super(), this.number = YY
      }
      eq(YY) {
        return this.number == YY.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function mq(YY, QY) {
      return YY.state.facet(Aq).formatNumber(QY, YY.state)
    }
    const Pq = yq.compute([Aq], (YY => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: YY => YY.state.facet(Dq),
      lineMarker: (YY, QY, bY) => bY.some((YY => YY.toDOM)) ? null : new Lq(mq(YY, YY.state.doc.lineAt(QY.from).number)),
      widgetMarker: (YY, QY, bY) => {
        for (let lY of YY.state.facet(Gq)) {
          let HY = lY(YY, QY, bY);
          if (HY) return HY
        }
        return null
      },
      lineMarkerChange: YY => YY.startState.facet(Aq) != YY.state.facet(Aq),
      initialSpacer: YY => new Lq(mq(YY, jq(YY.state.doc.lines))),
      updateSpacer(YY, QY) {
        let bY = mq(QY.view, jq(QY.view.state.doc.lines));
        return bY == YY.number ? YY : new Lq(bY)
      },
      domEventHandlers: YY.facet(Aq).domEventHandlers,
      side: "before"
    })));

    function rq() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Aq.of(YY), fq(), Pq]
    }

    function jq(YY) {
      let QY = 9;
      for (; QY < YY;) QY = 10 * QY + 9;
      return QY
    }
    const cq = new class extends vq {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      hq = qq.compute(["selection"], (YY => {
        let QY = [],
          bY = -1;
        for (let lY of YY.selection.TZ) {
          let HY = YY.doc.lineAt(lY.head).from;
          HY > bY && (bY = HY, QY.push(cq.range(HY)))
        }
        return lY.z.of(QY)
      }));

    function wq() {
      return hq
    }
  },
  54830: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => iY,
      D: () => oY,
      d: () => lY,
      h: () => CY,
      l: () => qY,
      m: () => pY,
      o: () => yY,
      s: () => zY,
      w: () => uY
    });
    const lY = 1024;
    let HY = 0;
    class vY {
      constructor(YY, QY) {
        this.from = YY, this.to = QY
      }
    }
    class qY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = HY++, this.perNode = !!YY.perNode, this.deserialize = YY.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = YY.combine || null
      }
      add(YY) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof YY && (YY = yY.match(YY)), QY => {
          let bY = YY(QY);
          return void 0 === bY ? null : [this, bY]
        }
      }
    }
    qY.closedBy = new qY({
      deserialize: YY => YY.split(" ")
    }), qY.openedBy = new qY({
      deserialize: YY => YY.split(" ")
    }), qY.group = new qY({
      deserialize: YY => YY.split(" ")
    }), qY.isolate = new qY({
      deserialize: YY => {
        if (YY && "rtl" != YY && "ltr" != YY && "auto" != YY) throw new RangeError("Invalid value for isolate: " + YY);
        return YY || "auto"
      }
    }), qY.contextHash = new qY({
      perNode: !0
    }), qY.lookAhead = new qY({
      perNode: !0
    }), qY.mounted = new qY({
      perNode: !0
    });
    class BY {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = YY, this.overlay = QY, this.parser = bY, this.bracketed = lY
      }
      static get(YY) {
        return YY && YY.props && YY.props[qY.mounted.id]
      }
    }
    const VY = Object.create(null);
    class yY {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = YY, this.props = QY, this.id = bY, this.flags = lY
      }
      static define(YY) {
        let QY = YY.props && YY.props.length ? Object.create(null) : VY,
          bY = (YY.top ? 1 : 0) | (YY.skipped ? 2 : 0) | (YY.error ? 4 : 0) | (null == YY.name ? 8 : 0),
          lY = new yY(YY.name || "", QY, YY.id, bY);
        if (YY.props)
          for (let HY of YY.props)
            if (Array.isArray(HY) || (HY = HY(lY)), HY) {
              if (HY[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              QY[HY[0].id] = HY[1]
            } return lY
      }
      prop(YY) {
        return this.props[YY.id]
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
      is(YY) {
        if ("string" == typeof YY) {
          if (this.name == YY) return !0;
          let QY = this.prop(qY.group);
          return !!QY && QY.indexOf(YY) > -1
        }
        return this.id == YY
      }
      static match(YY) {
        let QY = Object.create(null);
        for (let bY in YY)
          for (let lY of bY.split(" ")) QY[lY] = YY[bY];
        return YY => {
          for (let bY = YY.prop(qY.group), lY = -1; lY < (bY ? bY.length : 0); lY++) {
            let HY = QY[lY < 0 ? YY.name : bY[lY]];
            if (HY) return HY
          }
        }
      }
    }
    yY.none = new yY("", Object.create(null), 0, 8);
    class pY {
      constructor(YY) {
        this.types = YY;
        for (let QY = 0; QY < YY.length; QY++)
          if (YY[QY].id != QY) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let YY = [];
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        for (let HY of this.types) {
          let QY = null;
          for (let YY of bY) {
            let bY = YY(HY);
            if (bY) {
              QY || (QY = Object.assign({}, HY.props));
              let YY = bY[1],
                lY = bY[0];
              lY.combine && lY.id in QY && (YY = lY.combine(QY[lY.id], YY)), QY[lY.id] = YY
            }
          }
          YY.push(QY ? new yY(HY.name, QY, HY.id, HY.flags) : HY)
        }
        return new pY(YY)
      }
    }
    const ZY = new WeakMap,
      fY = new WeakMap;
    var CY;
    ! function(YY) {
      YY[YY.ExcludeBuffers = 1] = "ExcludeBuffers", YY[YY.IncludeAnonymous = 2] = "IncludeAnonymous", YY[YY.IgnoreMounts = 4] = "IgnoreMounts", YY[YY.IgnoreOverlays = 8] = "IgnoreOverlays", YY[YY.EnterBracketed = 16] = "EnterBracketed"
    }(CY || (CY = {}));
    class oY {
      constructor(YY, QY, bY, lY, HY) {
        if (this.type = YY, this.children = QY, this.positions = bY, this.length = lY, this.props = null, HY && HY.length) {
          this.props = Object.create(null);
          for (let [YY, QY] of HY) this.props["number" == typeof YY ? YY : YY.id] = QY
        }
      }
      toString() {
        let YY = BY.get(this);
        if (YY && !YY.overlay) return YY.tree.toString();
        let QY = "";
        for (let bY of this.children) {
          let YY = bY.toString();
          YY && (QY && (QY += ","), QY += YY)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (QY.length ? "(" + QY + ")" : "") : QY
      }
      cursor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new cY(this.topNode, YY)
      }
      cursorAt(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = ZY.get(this) || this.topNode,
          lY = new cY(bY);
        return lY.moveTo(YY, QY), ZY.set(this, lY._tree), lY
      }
      get topNode() {
        return new GY(this, 0, 0, null)
      }
      resolve(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = eY(ZY.get(this) || this.topNode, YY, QY, !1);
        return ZY.set(this, bY), bY
      }
      resolveInner(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = eY(fY.get(this) || this.topNode, YY, QY, !0);
        return fY.set(this, bY), bY
      }
      resolveStack(YY) {
        return function(YY, QY, bY) {
          let lY = YY.resolveInner(QY, bY),
            HY = null;
          for (let vY = lY instanceof GY ? lY : lY.context.parent; vY; vY = vY.parent)
            if (vY.index < 0) {
              let YY = vY.parent;
              (HY || (HY = [lY])).push(YY.resolve(QY, bY)), vY = YY
            } else {
              let YY = BY.get(vY.tree);
              if (YY && YY.overlay && YY.overlay[0].from <= QY && YY.overlay[YY.overlay.length - 1].to >= QY) {
                let qY = new GY(YY.tree, YY.overlay[0].from + vY.from, -1, vY);
                (HY || (HY = [lY])).push(eY(qY, QY, bY, !1))
              }
            } return HY ? rY(HY) : lY
        }(this, YY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(YY) {
        let {
          enter: QY,
          leave: bY,
          from: lY = 0,
          to: HY = this.length
        } = YY, vY = YY.mode || 0, qY = (vY & CY.IncludeAnonymous) > 0;
        for (let BY = this.cursor(vY | CY.IncludeAnonymous);;) {
          let YY = !1;
          if (BY.from <= HY && BY.to >= lY && (!qY && BY.type.isAnonymous || !1 !== QY(BY))) {
            if (BY.firstChild()) continue;
            YY = !0
          }
          for (; YY && bY && (qY || !BY.type.isAnonymous) && bY(BY), !BY.nextSibling();) {
            if (!BY.parent()) return;
            YY = !0
          }
        }
      }
      prop(YY) {
        return YY.perNode ? this.props ? this.props[YY.id] : void 0 : this.type.prop(YY)
      }
      get propValues() {
        let YY = [];
        if (this.props)
          for (let QY in this.props) YY.push([+QY, this.props[QY]]);
        return YY
      }
      balance() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : gY(yY.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((YY, QY, bY) => new oY(this.type, YY, QY, bY, this.propValues)), YY.makeTree || ((YY, QY, bY) => new oY(yY.none, YY, QY, bY)))
      }
      static build(YY) {
        return function(YY) {
          var QY;
          let {
            buffer: bY,
            nodeSet: HY,
            maxBufferLength: vY = lY,
            reused: BY = [],
            minRepeatType: VY = HY.types.length
          } = YY, yY = Array.isArray(bY) ? new FY(bY, bY.length) : bY, pY = HY.types, ZY = 0, fY = 0;

          function CY(YY, QY, bY, lY, qY, oY) {
            let {
              id: FY,
              start: mY,
              end: PY,
              size: rY
            } = yY, jY = fY, cY = ZY;
            if (rY < 0) {
              if (yY.next(), -1 == rY) {
                let QY = BY[FY];
                return bY.push(QY), void lY.push(mY - YY)
              }
              if (-3 == rY) return void(ZY = FY);
              if (-4 == rY) return void(fY = FY);
              throw new RangeError(`Unrecognized record size: ${rY}`)
            }
            let hY, wY, dY = pY[FY],
              zY = mY - YY;
            if (PY - mY <= vY && (wY = AY(yY.pos - QY, qY))) {
              let QY = new Uint16Array(wY.size - wY.skip),
                bY = yY.pos - wY.size,
                lY = QY.length;
              for (; yY.pos > bY;) lY = LY(wY.start, QY, lY);
              hY = new xY(QY, PY - wY.start, HY), zY = wY.start - YY
            } else {
              let YY = yY.pos - rY;
              yY.next();
              let QY = [],
                bY = [],
                lY = FY >= VY ? FY : -1,
                HY = 0,
                qY = PY;
              for (; yY.pos > YY;) lY >= 0 && yY.id == lY && yY.size >= 0 ? (yY.end <= qY - vY && (DY(QY, bY, mY, HY, yY.end, qY, lY, jY, cY), HY = QY.length, qY = yY.end), yY.next()) : oY > 2500 ? KY(mY, YY, QY, bY) : CY(mY, YY, QY, bY, lY, oY + 1);
              if (lY >= 0 && HY > 0 && HY < QY.length && DY(QY, bY, mY, HY, mY, qY, lY, jY, cY), QY.reverse(), bY.reverse(), lY > -1 && HY > 0) {
                let YY = eY(dY, cY);
                hY = gY(dY, QY, bY, 0, QY.length, 0, PY - mY, YY, YY)
              } else hY = GY(dY, QY, bY, PY - mY, jY - PY, cY)
            }
            bY.push(hY), lY.push(zY)
          }

          function KY(YY, QY, bY, lY) {
            let qY = [],
              BY = 0,
              VY = -1;
            for (; yY.pos > QY;) {
              let {
                id: YY,
                start: QY,
                end: bY,
                size: lY
              } = yY;
              if (lY > 4) yY.next();
              else {
                if (VY > -1 && QY < VY) break;
                VY < 0 && (VY = bY - vY), qY.push(YY, QY, bY), BY++, yY.next()
              }
            }
            if (BY) {
              let QY = new Uint16Array(4 * BY),
                vY = qY[qY.length - 2];
              for (let YY = qY.length - 3, bY = 0; YY >= 0; YY -= 3) QY[bY++] = qY[YY], QY[bY++] = qY[YY + 1] - vY, QY[bY++] = qY[YY + 2] - vY, QY[bY++] = bY;
              bY.push(new xY(QY, qY[2] - vY, HY)), lY.push(vY - YY)
            }
          }

          function eY(YY, QY) {
            return (bY, lY, HY) => {
              let vY, BY, VY = 0,
                yY = bY.length - 1;
              if (yY >= 0 && (vY = bY[yY]) instanceof oY) {
                if (!yY && vY.type == YY && vY.length == HY) return vY;
                (BY = vY.prop(qY.lookAhead)) && (VY = lY[yY] + vY.length + BY)
              }
              return GY(YY, bY, lY, HY, VY, QY)
            }
          }

          function DY(YY, QY, bY, lY, vY, qY, BY, VY, yY) {
            let pY = [],
              ZY = [];
            for (; YY.length > lY;) pY.push(YY.pop()), ZY.push(QY.pop() + bY - vY);
            YY.push(GY(HY.types[BY], pY, ZY, qY - vY, VY - qY, yY)), QY.push(vY - bY)
          }

          function GY(YY, QY, bY, lY, HY, vY, BY) {
            if (vY) {
              let YY = [qY.contextHash, vY];
              BY = BY ? [YY].concat(BY) : [YY]
            }
            if (HY > 25) {
              let YY = [qY.lookAhead, HY];
              BY = BY ? [YY].concat(BY) : [YY]
            }
            return new oY(YY, QY, bY, lY, BY)
          }

          function AY(YY, QY) {
            let bY = yY.fork(),
              lY = 0,
              HY = 0,
              qY = 0,
              BY = bY.end - vY,
              pY = {
                size: 0,
                start: 0,
                skip: 0
              };
            YY: for (let vY = bY.pos - YY; bY.pos > vY;) {
              let YY = bY.size;
              if (bY.id == QY && YY >= 0) {
                pY.size = lY, pY.start = HY, pY.skip = qY, qY += 4, lY += 4, bY.next();
                continue
              }
              let yY = bY.pos - YY;
              if (YY < 0 || yY < vY || bY.start < BY) break;
              let ZY = bY.id >= VY ? 4 : 0,
                fY = bY.start;
              for (bY.next(); bY.pos > yY;) {
                if (bY.size < 0) {
                  if (-3 != bY.size && -4 != bY.size) break YY;
                  ZY += 4
                } else bY.id >= VY && (ZY += 4);
                bY.next()
              }
              HY = fY, lY += YY, qY += ZY
            }
            return (QY < 0 || lY == YY) && (pY.size = lY, pY.start = HY, pY.skip = qY), pY.size > 4 ? pY : void 0
          }

          function LY(YY, QY, bY) {
            let {
              id: lY,
              start: HY,
              end: vY,
              size: qY
            } = yY;
            if (yY.next(), qY >= 0 && lY < VY) {
              let BY = bY;
              if (qY > 4) {
                let lY = yY.pos - (qY - 4);
                for (; yY.pos > lY;) bY = LY(YY, QY, bY)
              }
              QY[--bY] = BY, QY[--bY] = vY - YY, QY[--bY] = HY - YY, QY[--bY] = lY
            } else - 3 == qY ? ZY = lY : -4 == qY && (fY = lY);
            return bY
          }
          let mY = [],
            PY = [];
          for (; yY.pos > 0;) CY(YY.start || 0, YY.bufferStart || 0, mY, PY, -1, 0);
          let rY = null !== (QY = YY.length) && void 0 !== QY ? QY : mY.length ? PY[0] + mY[0].length : 0;
          return new oY(pY[YY.topID], mY.reverse(), PY.reverse(), rY)
        }(YY)
      }
    }
    oY.empty = new oY(yY.none, [], [], 0);
    class FY {
      constructor(YY, QY) {
        this.buffer = YY, this.index = QY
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
        return new FY(this.buffer, this.index)
      }
    }
    class xY {
      constructor(YY, QY, bY) {
        this.buffer = YY, this.length = QY, this.set = bY
      }
      get type() {
        return yY.none
      }
      toString() {
        let YY = [];
        for (let QY = 0; QY < this.buffer.length;) YY.push(this.childString(QY)), QY = this.buffer[QY + 3];
        return YY.join(",")
      }
      childString(YY) {
        let QY = this.buffer[YY],
          bY = this.buffer[YY + 3],
          lY = this.set.types[QY],
          HY = lY.name;
        if (/\W/.test(HY) && !lY.isError && (HY = JSON.stringify(HY)), bY == (YY += 4)) return HY;
        let vY = [];
        for (; YY < bY;) vY.push(this.childString(YY)), YY = this.buffer[YY + 3];
        return HY + "(" + vY.join(",") + ")"
      }
      findChild(YY, QY, bY, lY, HY) {
        let {
          buffer: vY
        } = this, qY = -1;
        for (let BY = YY; BY != QY && !(KY(HY, lY, vY[BY + 1], vY[BY + 2]) && (qY = BY, bY > 0)); BY = vY[BY + 3]);
        return qY
      }
      slice(YY, QY, bY) {
        let lY = this.buffer,
          HY = new Uint16Array(QY - YY),
          vY = 0;
        for (let qY = YY, BY = 0; qY < QY;) {
          HY[BY++] = lY[qY++], HY[BY++] = lY[qY++] - bY;
          let QY = HY[BY++] = lY[qY++] - bY;
          HY[BY++] = lY[qY++] - YY, vY = Math.max(vY, QY)
        }
        return new xY(HY, vY, this.set)
      }
    }

    function KY(YY, QY, bY, lY) {
      switch (YY) {
        case -2:
          return bY < QY;
        case -1:
          return lY >= QY && bY < QY;
        case 0:
          return bY < QY && lY > QY;
        case 1:
          return bY <= QY && lY > QY;
        case 2:
          return lY > QY;
        case 4:
          return !0
      }
    }

    function eY(YY, QY, bY, lY) {
      for (var HY; YY.from == YY.to || (bY < 1 ? YY.from >= QY : YY.from > QY) || (bY > -1 ? YY.to <= QY : YY.to < QY);) {
        let QY = !lY && YY instanceof GY && YY.index < 0 ? null : YY.parent;
        if (!QY) return YY;
        YY = QY
      }
      let vY = lY ? 0 : CY.IgnoreOverlays;
      if (lY)
        for (let qY = YY, BY = qY.parent; BY; qY = BY, BY = qY.parent) qY instanceof GY && qY.index < 0 && (null === (HY = BY.enter(QY, bY, vY)) || void 0 === HY ? void 0 : HY.from) != qY.from && (YY = BY);
      for (;;) {
        let lY = YY.enter(QY, bY, vY);
        if (!lY) return YY;
        YY = lY
      }
    }
    class DY {
      cursor() {
        return new cY(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(YY) {
        let QY = AY(this, YY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return QY.length ? QY[0] : null
      }
      getChildren(YY) {
        return AY(this, YY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(YY) {
        return eY(this, YY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(YY) {
        return eY(this, YY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(YY) {
        return LY(this.parent, YY)
      }
      enterUnfinishedNodesBefore(YY) {
        let QY = this.childBefore(YY),
          bY = this;
        for (; QY;) {
          let YY = QY.lastChild;
          if (!YY || YY.to != QY.to) break;
          YY.type.isError && YY.from == YY.to ? (bY = QY, QY = YY.prevSibling) : QY = YY
        }
        return bY
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class GY extends DY {
      constructor(YY, QY, bY, lY) {
        super(), this._tree = YY, this.from = QY, this.index = bY, this._parent = lY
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
      nextChild(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let vY = this;;) {
          for (let {
              children: qY,
              positions: VY
            } = vY._tree, yY = QY > 0 ? qY.length : -1; YY != yY; YY += QY) {
            let yY, pY = qY[YY],
              ZY = VY[YY] + vY.from;
            if (HY & CY.EnterBracketed && pY instanceof oY && (yY = BY.get(pY)) && !yY.overlay && yY.bracketed && bY >= ZY && bY <= ZY + pY.length || KY(lY, bY, ZY, ZY + pY.length))
              if (pY instanceof xY) {
                if (HY & CY.ExcludeBuffers) continue;
                let qY = pY.findChild(0, pY.buffer.length, QY, bY - ZY, lY);
                if (qY > -1) return new PY(new mY(vY, pY, YY, ZY), null, qY)
              } else if (HY & CY.IncludeAnonymous || !pY.type.isAnonymous || hY(pY)) {
              let qY;
              if (!(HY & CY.IgnoreMounts) && (qY = BY.get(pY)) && !qY.overlay) return new GY(qY.tree, ZY, YY, vY);
              let VY = new GY(pY, ZY, YY, vY);
              return HY & CY.IncludeAnonymous || !VY.type.isAnonymous ? VY : VY.nextChild(QY < 0 ? pY.children.length - 1 : 0, QY, bY, lY, HY)
            }
          }
          if (HY & CY.IncludeAnonymous || !vY.type.isAnonymous) return null;
          if (YY = vY.index >= 0 ? vY.index + QY : QY < 0 ? -1 : vY._parent._tree.children.length, vY = vY._parent, !vY) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(YY) {
        return this.nextChild(0, 1, YY, 2)
      }
      childBefore(YY) {
        return this.nextChild(this._tree.children.length - 1, -1, YY, -2)
      }
      prop(YY) {
        return this._tree.prop(YY)
      }
      enter(YY, QY) {
        let bY, lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(lY & CY.IgnoreOverlays) && (bY = BY.get(this._tree)) && bY.overlay) {
          let HY = YY - this.from,
            vY = lY & CY.EnterBracketed && bY.bracketed;
          for (let {
              from: YY,
              to: lY
            }
            of bY.overlay)
            if ((QY > 0 || vY ? YY <= HY : YY < HY) && (QY < 0 || vY ? lY >= HY : lY > HY)) return new GY(bY.tree, bY.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, YY, QY, lY)
      }
      nextSignificantParent() {
        let YY = this;
        for (; YY.type.isAnonymous && YY._parent;) YY = YY._parent;
        return YY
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

    function AY(YY, QY, bY, lY) {
      let HY = YY.cursor(),
        vY = [];
      if (!HY.firstChild()) return vY;
      if (null != bY)
        for (let qY = !1; !qY;)
          if (qY = HY.type.is(bY), !HY.nextSibling()) return vY;
      for (;;) {
        if (null != lY && HY.type.is(lY)) return vY;
        if (HY.type.is(QY) && vY.push(HY.node), !HY.nextSibling()) return null == lY ? vY : []
      }
    }

    function LY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QY.length - 1;
      for (let lY = YY; bY >= 0; lY = lY.parent) {
        if (!lY) return !1;
        if (!lY.type.isAnonymous) {
          if (QY[bY] && QY[bY] != lY.name) return !1;
          bY--
        }
      }
      return !0
    }
    class mY {
      constructor(YY, QY, bY, lY) {
        this.parent = YY, this.buffer = QY, this.index = bY, this.start = lY
      }
    }
    class PY extends DY {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(YY, QY, bY) {
        super(), this.context = YY, this._parent = QY, this.index = bY, this.type = YY.buffer.set.types[YY.buffer.buffer[bY]]
      }
      child(YY, QY, bY) {
        let {
          buffer: lY
        } = this.context, HY = lY.findChild(this.index + 4, lY.buffer[this.index + 3], YY, QY - this.context.start, bY);
        return HY < 0 ? null : new PY(this.context, this, HY)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(YY) {
        return this.child(1, YY, 2)
      }
      childBefore(YY) {
        return this.child(-1, YY, -2)
      }
      prop(YY) {
        return this.type.prop(YY)
      }
      enter(YY, QY) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & CY.ExcludeBuffers) return null;
        let {
          buffer: bY
        } = this.context, lY = bY.findChild(this.index + 4, bY.buffer[this.index + 3], QY > 0 ? 1 : -1, YY - this.context.start, QY);
        return lY < 0 ? null : new PY(this.context, this, lY)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(YY) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + YY, YY, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: YY
        } = this.context, QY = YY.buffer[this.index + 3];
        return QY < (this._parent ? YY.buffer[this._parent.index + 3] : YY.buffer.length) ? new PY(this.context, this._parent, QY) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: YY
        } = this.context, QY = this._parent ? this._parent.index + 4 : 0;
        return this.index == QY ? this.externalSibling(-1) : new PY(this.context, this._parent, YY.findChild(QY, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let YY = [],
          QY = [],
          {
            buffer: bY
          } = this.context,
          lY = this.index + 4,
          HY = bY.buffer[this.index + 3];
        if (HY > lY) {
          let vY = bY.buffer[this.index + 1];
          YY.push(bY.slice(lY, HY, vY)), QY.push(0)
        }
        return new oY(this.type, YY, QY, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function rY(YY) {
      if (!YY.length) return null;
      let QY = 0,
        bY = YY[0];
      for (let vY = 1; vY < YY.length; vY++) {
        let lY = YY[vY];
        (lY.from > bY.from || lY.to < bY.to) && (bY = lY, QY = vY)
      }
      let lY = bY instanceof GY && bY.index < 0 ? null : bY.parent,
        HY = YY.slice();
      return lY ? HY[QY] = lY : HY.splice(QY, 1), new jY(HY, bY)
    }
    class jY {
      constructor(YY, QY) {
        this.heads = YY, this.node = QY
      }
      get next() {
        return rY(this.heads)
      }
    }
    class cY {
      get name() {
        return this.type.name
      }
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = QY & ~CY.EnterBracketed, YY instanceof GY) this.yieldNode(YY);
        else {
          this._tree = YY.context.parent, this.buffer = YY.context;
          for (let QY = YY._parent; QY; QY = QY._parent) this.stack.unshift(QY.index);
          this.bufferNode = YY, this.yieldBuf(YY.index)
        }
      }
      yieldNode(YY) {
        return !!YY && (this._tree = YY, this.type = YY.type, this.from = YY.from, this.to = YY.to, !0)
      }
      yieldBuf(YY, QY) {
        this.index = YY;
        let {
          start: bY,
          buffer: lY
        } = this.buffer;
        return this.type = QY || lY.set.types[lY.buffer[YY]], this.from = bY + lY.buffer[YY + 1], this.to = bY + lY.buffer[YY + 2], !0
      }
      yield(YY) {
        return !!YY && (YY instanceof GY ? (this.buffer = null, this.yieldNode(YY)) : (this.buffer = YY.context, this.yieldBuf(YY.index, YY.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(YY, QY, bY) {
        if (!this.buffer) return this.yield(this._tree.nextChild(YY < 0 ? this._tree._tree.children.length - 1 : 0, YY, QY, bY, this.mode));
        let {
          buffer: lY
        } = this.buffer, HY = lY.findChild(this.index + 4, lY.buffer[this.index + 3], YY, QY - this.buffer.start, bY);
        return !(HY < 0) && (this.stack.push(this.index), this.yieldBuf(HY))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(YY) {
        return this.enterChild(1, YY, 2)
      }
      childBefore(YY) {
        return this.enterChild(-1, YY, -2)
      }
      enter(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(bY & CY.ExcludeBuffers) && this.enterChild(1, YY, QY) : this.yield(this._tree.enter(YY, QY, bY))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & CY.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let YY = this.mode & CY.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(YY)
      }
      sibling(YY) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + YY, YY, 0, 4, this.mode));
        let {
          buffer: QY
        } = this.buffer, bY = this.stack.length - 1;
        if (YY < 0) {
          let YY = bY < 0 ? 0 : this.stack[bY] + 4;
          if (this.index != YY) return this.yieldBuf(QY.findChild(YY, this.index, -1, 0, 4))
        } else {
          let YY = QY.buffer[this.index + 3];
          if (YY < (bY < 0 ? QY.buffer.length : QY.buffer[this.stack[bY] + 3])) return this.yieldBuf(YY)
        }
        return bY < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + YY, YY, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(YY) {
        let QY, bY, {
          buffer: lY
        } = this;
        if (lY) {
          if (YY > 0) {
            if (this.index < lY.buffer.buffer.length) return !1
          } else
            for (let YY = 0; YY < this.index; YY++)
              if (lY.buffer.buffer[YY + 3] < this.index) return !1;
          ({
            index: QY,
            parent: bY
          } = lY)
        } else({
          index: QY,
          _parent: bY
        } = this._tree);
        for (; bY;
          ({
            index: QY,
            _parent: bY
          } = bY))
          if (QY > -1)
            for (let lY = QY + YY, HY = YY < 0 ? -1 : bY._tree.children.length; lY != HY; lY += YY) {
              let YY = bY._tree.children[lY];
              if (this.mode & CY.IncludeAnonymous || YY instanceof xY || !YY.type.isAnonymous || hY(YY)) return !1
            }
        return !0
      }
      move(YY, QY) {
        if (QY && this.enterChild(YY, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(YY)) return !0;
          if (this.atLastNode(YY) || !this.parent()) return !1
        }
      }
      next() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, YY)
      }
      prev() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, YY)
      }
      moveTo(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (QY < 1 ? this.from >= YY : this.from > YY) || (QY > -1 ? this.to <= YY : this.to < YY)) && this.parent(););
        for (; this.enterChild(1, YY, QY););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let YY = this.bufferNode,
          QY = null,
          bY = 0;
        if (YY && YY.context == this.buffer) YY: for (let lY = this.index, HY = this.stack.length; HY >= 0;) {
          for (let vY = YY; vY; vY = vY._parent)
            if (vY.index == lY) {
              if (lY == this.index) return vY;
              QY = vY, bY = HY + 1;
              break YY
            } lY = this.stack[--HY]
        }
        for (let lY = bY; lY < this.stack.length; lY++) QY = new PY(this.buffer, QY, this.stack[lY]);
        return this.bufferNode = new PY(this.buffer, QY, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(YY, QY) {
        for (let bY = 0;;) {
          let lY = !1;
          if (this.type.isAnonymous || !1 !== YY(this)) {
            if (this.firstChild()) {
              bY++;
              continue
            }
            this.type.isAnonymous || (lY = !0)
          }
          for (;;) {
            if (lY && QY && QY(this), lY = this.type.isAnonymous, !bY) return;
            if (this.nextSibling()) break;
            this.parent(), bY--, lY = !0
          }
        }
      }
      matchContext(YY) {
        if (!this.buffer) return LY(this.node.parent, YY);
        let {
          buffer: QY
        } = this.buffer, {
          types: bY
        } = QY.set;
        for (let lY = YY.length - 1, HY = this.stack.length - 1; lY >= 0; HY--) {
          if (HY < 0) return LY(this._tree, YY, lY);
          let vY = bY[QY.buffer[this.stack[HY]]];
          if (!vY.isAnonymous) {
            if (YY[lY] && YY[lY] != vY.name) return !1;
            lY--
          }
        }
        return !0
      }
    }

    function hY(YY) {
      return YY.children.some((YY => YY instanceof xY || !YY.type.isAnonymous || hY(YY)))
    }
    const wY = new WeakMap;

    function dY(YY, QY) {
      if (!YY.isAnonymous || QY instanceof xY || QY.type != YY) return 1;
      let bY = wY.get(QY);
      if (null == bY) {
        bY = 1;
        for (let lY of QY.children) {
          if (lY.type != YY || !(lY instanceof oY)) {
            bY = 1;
            break
          }
          bY += dY(YY, lY)
        }
        wY.set(QY, bY)
      }
      return bY
    }

    function gY(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
      let yY = 0;
      for (let CY = lY; CY < HY; CY++) yY += dY(YY, QY[CY]);
      let pY = Math.ceil(1.5 * yY / 8),
        ZY = [],
        fY = [];
      return function QY(bY, lY, HY, qY, BY) {
        for (let yY = HY; yY < qY;) {
          let HY = yY,
            CY = lY[yY],
            oY = dY(YY, bY[yY]);
          for (yY++; yY < qY; yY++) {
            let QY = dY(YY, bY[yY]);
            if (oY + QY >= pY) break;
            oY += QY
          }
          if (yY == HY + 1) {
            if (oY > pY) {
              let YY = bY[HY];
              QY(YY.children, YY.positions, 0, YY.children.length, lY[HY] + BY);
              continue
            }
            ZY.push(bY[HY])
          } else {
            let QY = lY[yY - 1] + bY[yY - 1].length - CY;
            ZY.push(gY(YY, bY, lY, HY, yY, CY, QY, null, VY))
          }
          fY.push(CY + BY - vY)
        }
      }(QY, bY, lY, HY, 0), (BY || VY)(ZY, fY, qY)
    }
    class zY {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(YY, QY, bY) {
        let lY = this.map.get(YY);
        lY || this.map.set(YY, lY = new Map), lY.set(QY, bY)
      }
      getBuffer(YY, QY) {
        let bY = this.map.get(YY);
        return bY && bY.get(QY)
      }
      set(YY, QY) {
        YY instanceof PY ? this.setBuffer(YY.context.buffer, YY.index, QY) : YY instanceof GY && this.map.set(YY.tree, QY)
      }
      get(YY) {
        return YY instanceof PY ? this.getBuffer(YY.context.buffer, YY.index) : YY instanceof GY ? this.map.get(YY.tree) : void 0
      }
      cursorSet(YY, QY) {
        YY.buffer ? this.setBuffer(YY.buffer.buffer, YY.index, QY) : this.map.set(YY.tree, QY)
      }
      cursorGet(YY) {
        return YY.buffer ? this.getBuffer(YY.buffer.buffer, YY.index) : this.map.get(YY.tree)
      }
    }
    class iY {
      constructor(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          vY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = YY, this.to = QY, this.tree = bY, this.offset = lY, this.open = (HY ? 1 : 0) | (vY ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          lY = [new iY(0, YY.length, YY, 0, !1, bY)];
        for (let HY of QY) HY.to > YY.length && lY.push(HY);
        return lY
      }
      static applyChanges(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!QY.length) return YY;
        let lY = [],
          HY = 1,
          vY = YY.length ? YY[0] : null;
        for (let qY = 0, BY = 0, VY = 0;; qY++) {
          let yY = qY < QY.length ? QY[qY] : null,
            pY = yY ? yY.fromA : 1e9;
          if (pY - BY >= bY)
            for (; vY && vY.from < pY;) {
              let QY = vY;
              if (BY >= QY.from || pY <= QY.to || VY) {
                let YY = Math.max(QY.from, BY) - VY,
                  bY = Math.min(QY.to, pY) - VY;
                QY = YY >= bY ? null : new iY(YY, bY, QY.tree, QY.offset + VY, qY > 0, !!yY)
              }
              if (QY && lY.push(QY), vY.to > pY) break;
              vY = HY < YY.length ? YY[HY++] : null
            }
          if (!yY) break;
          BY = yY.toA, VY = yY.toA - yY.toB
        }
        return lY
      }
    }
    class uY {
      startParse(YY, QY, bY) {
        return "string" == typeof YY && (YY = new OY(YY)), bY = bY ? bY.length ? bY.map((YY => new vY(YY.from, YY.to))) : [new vY(0, 0)] : [new vY(0, YY.length)], this.createParse(YY, QY || [], bY)
      }
      parse(YY, QY, bY) {
        let lY = this.startParse(YY, QY, bY);
        for (;;) {
          let YY = lY.advance();
          if (YY) return YY
        }
      }
    }
    class OY {
      constructor(YY) {
        this.string = YY
      }
      get length() {
        return this.string.length
      }
      chunk(YY) {
        return this.string.slice(YY)
      }
      get lineChunks() {
        return !1
      }
      read(YY, QY) {
        return this.string.slice(YY, QY)
      }
    }
    new qY({
      perNode: !0
    })
  },
  54832: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY,
      d: () => VY,
      f: () => ZY,
      g: () => wY
    });
    var lY = bY(54830);
    let HY = 0;
    class vY {
      constructor(YY, QY, bY, lY) {
        this.name = YY, this.set = QY, this.base = bY, this.modified = lY, this.id = HY++
      }
      toString() {
        let {
          name: YY
        } = this;
        for (let QY of this.modified) QY.name && (YY = `${QY.name}(${YY})`);
        return YY
      }
      static define(YY, QY) {
        let bY = "string" == typeof YY ? YY : "?";
        if (YY instanceof vY && (QY = YY), null === QY || void 0 === QY ? void 0 : QY.base) throw new Error("Can not derive from a modified tag");
        let lY = new vY(bY, [], null, []);
        if (lY.set.push(lY), QY)
          for (let HY of QY.set) lY.set.push(HY);
        return lY
      }
      static defineModifier(YY) {
        let QY = new BY(YY);
        return YY => YY.modified.indexOf(QY) > -1 ? YY : BY.get(YY.base || YY, YY.modified.concat(QY).sort(((YY, QY) => YY.id - QY.id)))
      }
    }
    let qY = 0;
    class BY {
      constructor(YY) {
        this.name = YY, this.instances = [], this.id = qY++
      }
      static get(YY, QY) {
        if (!QY.length) return YY;
        let bY = QY[0].instances.find((bY => {
          return bY.base == YY && (lY = QY, HY = bY.modified, lY.length == HY.length && lY.every(((YY, QY) => YY == HY[QY])));
          var lY, HY
        }));
        if (bY) return bY;
        let lY = [],
          HY = new vY(YY.name, lY, YY, QY);
        for (let vY of QY) vY.instances.push(HY);
        let qY = function(YY) {
          let QY = [
            []
          ];
          for (let bY = 0; bY < YY.length; bY++)
            for (let lY = 0, HY = QY.length; lY < HY; lY++) QY.push(QY[lY].concat(YY[bY]));
          return QY.sort(((YY, QY) => QY.length - YY.length))
        }(QY);
        for (let vY of YY.set)
          if (!vY.modified.length)
            for (let YY of qY) lY.push(BY.get(vY, YY));
        return HY
      }
    }

    function VY(YY) {
      let QY = Object.create(null);
      for (let bY in YY) {
        let lY = YY[bY];
        Array.isArray(lY) || (lY = [lY]);
        for (let YY of bY.split(" "))
          if (YY) {
            let bY = [],
              HY = 2,
              vY = YY;
            for (let QY = 0;;) {
              if ("..." == vY && QY > 0 && QY + 3 == YY.length) {
                HY = 1;
                break
              }
              let lY = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(vY);
              if (!lY) throw new RangeError("Invalid path: " + YY);
              if (bY.push("*" == lY[0] ? "" : '"' == lY[0][0] ? JSON.parse(lY[0]) : lY[0]), QY += lY[0].length, QY == YY.length) break;
              let qY = YY[QY++];
              if (QY == YY.length && "!" == qY) {
                HY = 0;
                break
              }
              if ("/" != qY) throw new RangeError("Invalid path: " + YY);
              vY = YY.slice(QY)
            }
            let qY = bY.length - 1,
              BY = bY[qY];
            if (!BY) throw new RangeError("Invalid path: " + YY);
            let VY = new pY(lY, HY, qY > 0 ? bY.slice(0, qY) : null);
            QY[BY] = VY.sort(QY[BY])
          }
      }
      return yY.add(QY)
    }
    const yY = new lY.l({
      combine(YY, QY) {
        let bY, lY, HY;
        for (; YY || QY;) {
          if (!YY || QY && YY.depth >= QY.depth ? (HY = QY, QY = QY.next) : (HY = YY, YY = YY.next), bY && bY.mode == HY.mode && !HY.context && !bY.context) continue;
          let vY = new pY(HY.tags, HY.mode, HY.context);
          bY ? bY.next = vY : lY = vY, bY = vY
        }
        return lY
      }
    });
    class pY {
      constructor(YY, QY, bY, lY) {
        this.tags = YY, this.mode = QY, this.context = bY, this.next = lY
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(YY) {
        return !YY || YY.depth < this.depth ? (this.next = YY, this) : (YY.next = this.sort(YY.next), YY)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function ZY(YY, QY) {
      let bY = Object.create(null);
      for (let vY of YY)
        if (Array.isArray(vY.tag))
          for (let YY of vY.tag) bY[YY.id] = vY.class;
        else bY[vY.tag.id] = vY.class;
      let {
        scope: lY,
        all: HY = null
      } = QY || {};
      return {
        style: YY => {
          let QY = HY;
          for (let lY of YY)
            for (let YY of lY.set) {
              let lY = bY[YY.id];
              if (lY) {
                QY = QY ? QY + " " + lY : lY;
                break
              }
            }
          return QY
        },
        scope: lY
      }
    }

    function fY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : YY.length,
        vY = new CY(lY, Array.isArray(QY) ? QY : [QY], bY);
      vY.highlightRange(YY.cursor(), lY, HY, "", vY.highlighters), vY.flush(HY)
    }
    pY.empty = new pY([], 2, null);
    class CY {
      constructor(YY, QY, bY) {
        this.at = YY, this.highlighters = QY, this.span = bY, this.class = ""
      }
      startSpan(YY, QY) {
        QY != this.class && (this.flush(YY), YY > this.at && (this.at = YY), this.class = QY)
      }
      flush(YY) {
        YY > this.at && this.class && this.span(this.at, YY, this.class)
      }
      highlightRange(YY, QY, bY, HY, vY) {
        let {
          type: qY,
          from: BY,
          to: VY
        } = YY;
        if (BY >= bY || VY <= QY) return;
        qY.isTop && (vY = this.highlighters.filter((YY => !YY.scope || YY.scope(qY))));
        let ZY = HY,
          fY = function(YY) {
            let QY = YY.type.prop(yY);
            for (; QY && QY.context && !YY.matchContext(QY.context);) QY = QY.next;
            return QY || null
          }(YY) || pY.empty,
          CY = function(YY, QY) {
            let bY = null;
            for (let lY of YY) {
              let YY = lY.style(QY);
              YY && (bY = bY ? bY + " " + YY : YY)
            }
            return bY
          }(vY, fY.tags);
        if (CY && (ZY && (ZY += " "), ZY += CY, 1 == fY.mode && (HY += (HY ? " " : "") + CY)), this.startSpan(Math.max(QY, BY), ZY), fY.opaque) return;
        let oY = YY.tree && YY.tree.prop(lY.l.mounted);
        if (oY && oY.overlay) {
          let lY = YY.node.enter(oY.overlay[0].from + BY, 1),
            qY = this.highlighters.filter((YY => !YY.scope || YY.scope(oY.tree.type))),
            yY = YY.firstChild();
          for (let pY = 0, fY = BY;; pY++) {
            let CY = pY < oY.overlay.length ? oY.overlay[pY] : null,
              FY = CY ? CY.from + BY : VY,
              xY = Math.max(QY, fY),
              KY = Math.min(bY, FY);
            if (xY < KY && yY)
              for (; YY.from < KY && (this.highlightRange(YY, xY, KY, HY, vY), this.startSpan(Math.min(KY, YY.to), ZY), !(YY.to >= FY) && YY.nextSibling()););
            if (!CY || FY > bY) break;
            fY = CY.to + BY, fY > QY && (this.highlightRange(lY.cursor(), Math.max(QY, CY.from + BY), Math.min(bY, fY), "", qY), this.startSpan(Math.min(bY, fY), ZY))
          }
          yY && YY.parent()
        } else if (YY.firstChild()) {
          oY && (HY = "");
          do {
            if (!(YY.to <= QY)) {
              if (YY.from >= bY) break;
              this.highlightRange(YY, QY, bY, HY, vY), this.startSpan(Math.min(bY, YY.to), ZY)
            }
          } while (YY.nextSibling());
          YY.parent()
        }
      }
    }
    const oY = vY.define,
      FY = oY(),
      xY = oY(),
      KY = oY(xY),
      eY = oY(xY),
      DY = oY(),
      GY = oY(DY),
      AY = oY(DY),
      LY = oY(),
      mY = oY(LY),
      PY = oY(),
      rY = oY(),
      jY = oY(),
      cY = oY(jY),
      hY = oY(),
      wY = {
        comment: FY,
        lineComment: oY(FY),
        blockComment: oY(FY),
        docComment: oY(FY),
        name: xY,
        variableName: oY(xY),
        typeName: KY,
        tagName: oY(KY),
        propertyName: eY,
        attributeName: oY(eY),
        className: oY(xY),
        labelName: oY(xY),
        namespace: oY(xY),
        macroName: oY(xY),
        literal: DY,
        string: GY,
        docString: oY(GY),
        character: oY(GY),
        attributeValue: oY(GY),
        number: AY,
        integer: oY(AY),
        float: oY(AY),
        bool: oY(DY),
        regexp: oY(DY),
        escape: oY(DY),
        color: oY(DY),
        url: oY(DY),
        keyword: PY,
        self: oY(PY),
        null: oY(PY),
        atom: oY(PY),
        unit: oY(PY),
        modifier: oY(PY),
        operatorKeyword: oY(PY),
        controlKeyword: oY(PY),
        definitionKeyword: oY(PY),
        moduleKeyword: oY(PY),
        operator: rY,
        derefOperator: oY(rY),
        arithmeticOperator: oY(rY),
        logicOperator: oY(rY),
        bitwiseOperator: oY(rY),
        compareOperator: oY(rY),
        updateOperator: oY(rY),
        definitionOperator: oY(rY),
        typeOperator: oY(rY),
        controlOperator: oY(rY),
        punctuation: jY,
        separator: oY(jY),
        bracket: cY,
        angleBracket: oY(cY),
        squareBracket: oY(cY),
        paren: oY(cY),
        brace: oY(cY),
        content: LY,
        heading: mY,
        heading1: oY(mY),
        heading2: oY(mY),
        heading3: oY(mY),
        heading4: oY(mY),
        heading5: oY(mY),
        heading6: oY(mY),
        contentSeparator: oY(LY),
        list: oY(LY),
        quote: oY(LY),
        emphasis: oY(LY),
        strong: oY(LY),
        link: oY(LY),
        monospace: oY(LY),
        strikethrough: oY(LY),
        inserted: oY(),
        deleted: oY(),
        changed: oY(),
        invalid: oY(),
        meta: hY,
        documentMeta: oY(hY),
        annotation: oY(hY),
        processingInstruction: oY(hY),
        definition: vY.defineModifier("definition"),
        constant: vY.defineModifier("constant"),
        function: vY.defineModifier("function"),
        standard: vY.defineModifier("standard"),
        local: vY.defineModifier("local"),
        special: vY.defineModifier("special")
      };
    for (let dY in wY) {
      let YY = wY[dY];
      YY instanceof vY && (YY.name = dY)
    }
    ZY([{
      tag: wY.link,
      class: "tok-link"
    }, {
      tag: wY.heading,
      class: "tok-heading"
    }, {
      tag: wY.emphasis,
      class: "tok-emphasis"
    }, {
      tag: wY.strong,
      class: "tok-strong"
    }, {
      tag: wY.keyword,
      class: "tok-keyword"
    }, {
      tag: wY.atom,
      class: "tok-atom"
    }, {
      tag: wY.bool,
      class: "tok-bool"
    }, {
      tag: wY.url,
      class: "tok-url"
    }, {
      tag: wY.labelName,
      class: "tok-labelName"
    }, {
      tag: wY.inserted,
      class: "tok-inserted"
    }, {
      tag: wY.deleted,
      class: "tok-deleted"
    }, {
      tag: wY.literal,
      class: "tok-literal"
    }, {
      tag: wY.string,
      class: "tok-string"
    }, {
      tag: wY.number,
      class: "tok-number"
    }, {
      tag: [wY.regexp, wY.escape, wY.special(wY.string)],
      class: "tok-string2"
    }, {
      tag: wY.variableName,
      class: "tok-variableName"
    }, {
      tag: wY.local(wY.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: wY.definition(wY.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: wY.special(wY.variableName),
      class: "tok-variableName2"
    }, {
      tag: wY.definition(wY.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: wY.typeName,
      class: "tok-typeName"
    }, {
      tag: wY.namespace,
      class: "tok-namespace"
    }, {
      tag: wY.className,
      class: "tok-className"
    }, {
      tag: wY.macroName,
      class: "tok-macroName"
    }, {
      tag: wY.propertyName,
      class: "tok-propertyName"
    }, {
      tag: wY.operator,
      class: "tok-operator"
    }, {
      tag: wY.comment,
      class: "tok-comment"
    }, {
      tag: wY.meta,
      class: "tok-meta"
    }, {
      tag: wY.invalid,
      class: "tok-invalid"
    }, {
      tag: wY.punctuation,
      class: "tok-punctuation"
    }])
  },
  54838: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY.i,
      f: () => qY.v,
      j: () => qY.F,
      k: () => qY.G,
      m: () => BY.p,
      p: () => mb,
      s: () => BY.N,
      t: () => BY.fb
    });
    var lY = bY(1805),
      HY = bY(1799),
      vY = bY(64),
      qY = bY(54799),
      BY = bY(54805),
      VY = bY(54822),
      yY = bY(54830);

    function pY(YY, QY) {
      return bY => {
        let {
          state: lY,
          dispatch: HY
        } = bY;
        if (lY.readOnly) return !1;
        let vY = YY(QY, lY);
        return !!vY && (HY(lY.update(vY)), !0)
      }
    }
    const ZY = pY(KY, 0),
      fY = pY(xY, 0),
      CY = pY(((YY, QY) => xY(YY, QY, function(YY) {
        let QY = [];
        for (let bY of YY.selection.TZ) {
          let lY = YY.doc.lineAt(bY.from),
            HY = bY.to <= lY.to ? lY : YY.doc.lineAt(bY.to);
          HY.from > lY.from && HY.from == bY.to && (HY = bY.to == lY.to + 1 ? lY : YY.doc.lineAt(bY.to - 1));
          let vY = QY.length - 1;
          vY >= 0 && QY[vY].to > lY.from ? QY[vY].to = HY.to : QY.push({
            from: lY.from + /^\s*/.exec(lY.text)[0].length,
            to: HY.to
          })
        }
        return QY
      }(QY))), 0);

    function oY(YY, QY) {
      let bY = YY.languageDataAt("commentTokens", QY, 1);
      return bY.length ? bY[0] : {}
    }
    const FY = 50;

    function xY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QY.selection.TZ,
        lY = bY.map((YY => oY(QY, YY.from).block));
      if (!lY.every((YY => YY))) return null;
      let HY = bY.map(((YY, bY) => function(YY, QY, bY, lY) {
        let HY, vY, {
            open: qY,
            close: BY
          } = QY,
          VY = YY.sliceDoc(bY - FY, bY),
          yY = YY.sliceDoc(lY, lY + FY),
          pY = /\s*$/.exec(VY)[0].length,
          ZY = /^\s*/.exec(yY)[0].length,
          fY = VY.length - pY;
        if (VY.slice(fY - qY.length, fY) == qY && yY.slice(ZY, ZY + BY.length) == BY) return {
          open: {
            pos: bY - pY,
            margin: pY && 1
          },
          close: {
            pos: lY + ZY,
            margin: ZY && 1
          }
        };
        lY - bY <= 2 * FY ? HY = vY = YY.sliceDoc(bY, lY) : (HY = YY.sliceDoc(bY, bY + FY), vY = YY.sliceDoc(lY - FY, lY));
        let CY = /^\s*/.exec(HY)[0].length,
          oY = /\s*$/.exec(vY)[0].length,
          xY = vY.length - oY - BY.length;
        return HY.slice(CY, CY + qY.length) == qY && vY.slice(xY, xY + BY.length) == BY ? {
          open: {
            pos: bY + CY + qY.length,
            margin: /\s/.test(HY.charAt(CY + qY.length)) ? 1 : 0
          },
          close: {
            pos: lY - oY - BY.length,
            margin: /\s/.test(vY.charAt(xY - 1)) ? 1 : 0
          }
        } : null
      }(QY, lY[bY], YY.from, YY.to)));
      if (2 != YY && !HY.every((YY => YY))) return {
        changes: QY.changes(bY.map(((YY, QY) => HY[QY] ? [] : [{
          from: YY.from,
          insert: lY[QY].open + " "
        }, {
          from: YY.to,
          insert: " " + lY[QY].close
        }])))
      };
      if (1 != YY && HY.some((YY => YY))) {
        let YY = [];
        for (let QY, bY = 0; bY < HY.length; bY++)
          if (QY = HY[bY]) {
            let HY = lY[bY],
              {
                open: vY,
                close: qY
              } = QY;
            YY.push({
              from: vY.pos - HY.open.length,
              to: vY.pos + vY.margin
            }, {
              from: qY.pos - qY.margin,
              to: qY.pos + HY.close.length
            })
          } return {
          changes: YY
        }
      }
      return null
    }

    function KY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QY.selection.TZ,
        lY = [],
        HY = -1;
      YY: for (let {
          from: vY,
          to: qY
        }
        of bY) {
        let YY, bY = lY.length,
          BY = 1e9;
        for (let VY = vY; VY <= qY;) {
          let bY = QY.doc.lineAt(VY);
          if (void 0 == YY && (YY = oY(QY, bY.from).line, !YY)) continue YY;
          if (bY.from > HY && (vY == qY || qY > bY.from)) {
            HY = bY.from;
            let QY = /^\s*/.exec(bY.text)[0].length,
              vY = QY == bY.length,
              qY = bY.text.slice(QY, QY + YY.length) == YY ? QY : -1;
            QY < bY.text.length && QY < BY && (BY = QY), lY.push({
              line: bY,
              comment: qY,
              token: YY,
              indent: QY,
              empty: vY,
              single: !1
            })
          }
          VY = bY.to + 1
        }
        if (BY < 1e9)
          for (let QY = bY; QY < lY.length; QY++) lY[QY].indent < lY[QY].line.text.length && (lY[QY].indent = BY);
        lY.length == bY + 1 && (lY[bY].single = !0)
      }
      if (2 != YY && lY.some((YY => YY.comment < 0 && (!YY.empty || YY.single)))) {
        let YY = [];
        for (let {
            line: QY,
            token: HY,
            indent: vY,
            empty: qY,
            single: BY
          }
          of lY) !BY && qY || YY.push({
          from: QY.from + vY,
          insert: HY + " "
        });
        let bY = QY.changes(YY);
        return {
          changes: bY,
          selection: QY.selection.map(bY, 1)
        }
      }
      if (1 != YY && lY.some((YY => YY.comment >= 0))) {
        let YY = [];
        for (let {
            line: QY,
            comment: bY,
            token: HY
          }
          of lY)
          if (bY >= 0) {
            let lY = QY.from + bY,
              vY = lY + HY.length;
            " " == QY.text[vY - QY.from] && vY++, YY.push({
              from: lY,
              to: vY
            })
          } return {
          changes: YY
        }
      }
      return null
    }
    const eY = qY.d.define(),
      DY = qY.d.define(),
      GY = qY.r.define(),
      AY = qY.r.define({
        combine: YY => (0, qY.T)(YY, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (YY, QY) => QY
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (YY, QY) => (bY, lY) => YY(bY, lY) || QY(bY, lY)
        })
      }),
      LY = qY.G.define({
        create: () => EY.empty,
        update(YY, QY) {
          let bY = QY.state.facet(AY),
            lY = QY.annotation(eY);
          if (lY) {
            let HY = hY.fromTransaction(QY, lY.selection),
              vY = lY.side,
              qY = 0 == vY ? YY.undone : YY.done;
            return qY = HY ? wY(qY, qY.length, bY.minDepth, HY) : iY(qY, QY.startState.selection), new EY(0 == vY ? lY.rest : qY, 0 == vY ? qY : lY.rest)
          }
          let HY = QY.annotation(DY);
          if ("full" != HY && "before" != HY || (YY = YY.isolate()), !1 === QY.annotation(qY.L.addToHistory)) return QY.changes.empty ? YY : YY.addMapping(QY.changes.desc);
          let vY = hY.fromTransaction(QY),
            BY = QY.annotation(qY.L.time),
            VY = QY.annotation(qY.L.userEvent);
          return vY ? YY = YY.addChanges(vY, BY, VY, bY, QY) : QY.selection && (YY = YY.addSelection(QY.startState.selection, BY, VY, bY.newGroupDelay)), "full" != HY && "after" != HY || (YY = YY.isolate()), YY
        },
        toJSON: YY => ({
          done: YY.done.map((YY => YY.toJSON())),
          undone: YY.undone.map((YY => YY.toJSON()))
        }),
        fromJSON: YY => new EY(YY.done.map(hY.fromJSON), YY.undone.map(hY.fromJSON))
      });

    function mY(YY, QY) {
      return function(bY) {
        let {
          state: lY,
          dispatch: HY
        } = bY;
        if (!QY && lY.readOnly) return !1;
        let vY = lY.field(LY, !1);
        if (!vY) return !1;
        let qY = vY.pop(YY, lY, QY);
        return !!qY && (HY(qY), !0)
      }
    }
    const PY = mY(0, !1),
      rY = mY(1, !1),
      jY = mY(0, !0),
      cY = mY(1, !0);
    class hY {
      constructor(YY, QY, bY, lY, HY) {
        this.changes = YY, this.effects = QY, this.mapped = bY, this.startSelection = lY, this.selectionsAfter = HY
      }
      setSelAfter(YY) {
        return new hY(this.changes, this.effects, this.mapped, this.startSelection, YY)
      }
      toJSON() {
        var YY, QY, bY;
        return {
          changes: null === (YY = this.changes) || void 0 === YY ? void 0 : YY.toJSON(),
          mapped: null === (QY = this.mapped) || void 0 === QY ? void 0 : QY.toJSON(),
          startSelection: null === (bY = this.startSelection) || void 0 === bY ? void 0 : bY.toJSON(),
          selectionsAfter: this.selectionsAfter.map((YY => YY.toJSON()))
        }
      }
      static fromJSON(YY) {
        return new hY(YY.changes && qY.ChangeSet.fromJSON(YY.changes), [], YY.mapped && qY.g.fromJSON(YY.mapped), YY.startSelection && qY.k.fromJSON(YY.startSelection), YY.selectionsAfter.map(qY.k.fromJSON))
      }
      static fromTransaction(YY, QY) {
        let bY = gY;
        for (let lY of YY.startState.facet(GY)) {
          let QY = lY(YY);
          QY.length && (bY = bY.concat(QY))
        }
        return !bY.length && YY.changes.empty ? null : new hY(YY.changes.invert(YY.startState.doc), bY, void 0, QY || YY.startState.selection, gY)
      }
      static selection(YY) {
        return new hY(void 0, gY, void 0, void 0, YY)
      }
    }

    function wY(YY, QY, bY, lY) {
      let HY = QY + 1 > bY + 20 ? QY - bY - 1 : 0,
        vY = YY.slice(HY, QY);
      return vY.push(lY), vY
    }

    function dY(YY, QY) {
      return YY.length ? QY.length ? YY.concat(QY) : YY : QY
    }
    const gY = [],
      zY = 200;

    function iY(YY, QY) {
      if (YY.length) {
        let bY = YY[YY.length - 1],
          lY = bY.selectionsAfter.slice(Math.max(0, bY.selectionsAfter.length - zY));
        return lY.length && lY[lY.length - 1].eq(QY) ? YY : (lY.push(QY), wY(YY, YY.length - 1, 1e9, bY.setSelAfter(lY)))
      }
      return [hY.selection([QY])]
    }

    function uY(YY) {
      let QY = YY[YY.length - 1],
        bY = YY.slice();
      return bY[YY.length - 1] = QY.setSelAfter(QY.selectionsAfter.slice(0, QY.selectionsAfter.length - 1)), bY
    }

    function OY(YY, QY) {
      if (!YY.length) return YY;
      let bY = YY.length,
        lY = gY;
      for (; bY;) {
        let HY = WY(YY[bY - 1], QY, lY);
        if (HY.changes && !HY.changes.empty || HY.effects.length) {
          let QY = YY.slice(0, bY);
          return QY[bY - 1] = HY, QY
        }
        QY = HY.mapped, bY--, lY = HY.selectionsAfter
      }
      return lY.length ? [hY.selection(lY)] : gY
    }

    function WY(YY, QY, bY) {
      let lY = dY(YY.selectionsAfter.length ? YY.selectionsAfter.map((YY => YY.map(QY))) : gY, bY);
      if (!YY.changes) return hY.selection(lY);
      let HY = YY.changes.map(QY),
        vY = QY.mapDesc(YY.changes, !0),
        BY = YY.mapped ? YY.mapped.composeDesc(vY) : vY;
      return new hY(HY, qY.F.mapEffects(YY.effects, QY), BY, YY.startSelection.map(vY), lY)
    }
    const tY = /^(input\.type|delete)($|\.)/;
    class EY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = YY, this.undone = QY, this.prevTime = bY, this.prevUserEvent = lY
      }
      isolate() {
        return this.prevTime ? new EY(this.done, this.undone) : this
      }
      addChanges(YY, QY, bY, lY, HY) {
        let vY = this.done,
          BY = vY[vY.length - 1];
        return vY = BY && BY.changes && !BY.changes.empty && YY.changes && (!bY || tY.test(bY)) && (!BY.selectionsAfter.length && QY - this.prevTime < lY.newGroupDelay && lY.joinToEvent(HY, function(YY, QY) {
          let bY = [],
            lY = !1;
          return YY.iterChangedRanges(((YY, QY) => bY.push(YY, QY))), QY.iterChangedRanges(((YY, QY, HY, vY) => {
            for (let qY = 0; qY < bY.length;) {
              let YY = bY[qY++],
                QY = bY[qY++];
              vY >= YY && HY <= QY && (lY = !0)
            }
          })), lY
        }(BY.changes, YY.changes)) || "input.type.compose" == bY) ? wY(vY, vY.length - 1, lY.minDepth, new hY(YY.changes.compose(BY.changes), dY(qY.F.mapEffects(YY.effects, BY.changes), BY.effects), BY.mapped, BY.startSelection, gY)) : wY(vY, vY.length, lY.minDepth, YY), new EY(vY, gY, QY, bY)
      }
      addSelection(YY, QY, bY, lY) {
        let HY = this.done.length ? this.done[this.done.length - 1].selectionsAfter : gY;
        return HY.length > 0 && QY - this.prevTime < lY && bY == this.prevUserEvent && bY && /^select($|\.)/.test(bY) && (vY = HY[HY.length - 1], qY = YY, vY.TZ.length == qY.TZ.length && 0 === vY.TZ.filter(((YY, QY) => YY.empty != qY.TZ[QY].empty)).length) ? this : new EY(iY(this.done, YY), this.undone, QY, bY);
        var vY, qY
      }
      addMapping(YY) {
        return new EY(OY(this.done, YY), OY(this.undone, YY), this.prevTime, this.prevUserEvent)
      }
      pop(YY, QY, bY) {
        let lY = 0 == YY ? this.done : this.undone;
        if (0 == lY.length) return null;
        let HY = lY[lY.length - 1],
          vY = HY.selectionsAfter[0] || (HY.startSelection ? HY.startSelection.map(HY.changes.invertedDesc, 1) : QY.selection);
        if (bY && HY.selectionsAfter.length) return QY.update({
          selection: HY.selectionsAfter[HY.selectionsAfter.length - 1],
          annotations: eY.of({
            side: YY,
            rest: uY(lY),
            selection: vY
          }),
          userEvent: 0 == YY ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (HY.changes) {
          let bY = 1 == lY.length ? gY : lY.slice(0, lY.length - 1);
          return HY.mapped && (bY = OY(bY, HY.mapped)), QY.update({
            changes: HY.changes,
            selection: HY.startSelection,
            effects: HY.effects,
            annotations: eY.of({
              side: YY,
              rest: bY,
              selection: vY
            }),
            filter: !1,
            userEvent: 0 == YY ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    EY.empty = new EY(gY, gY);
    const UY = [{
      key: "Mod-z",
      run: PY,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: rY,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: rY,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: jY,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: cY,
      preventDefault: !0
    }];

    function NY(YY, QY) {
      return qY.k.create(YY.TZ.map(QY), YY.mainIndex)
    }

    function IY(YY, QY) {
      return YY.update({
        selection: QY,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function sY(YY, QY) {
      let {
        state: bY,
        dispatch: lY
      } = YY, HY = NY(bY.selection, QY);
      return !HY.eq(bY.selection, !0) && (lY(IY(bY, HY)), !0)
    }

    function nY(YY, QY) {
      return qY.k.cursor(QY ? YY.to : YY.from)
    }

    function MY(YY, QY) {
      return sY(YY, (bY => bY.empty ? YY.moveByChar(bY, QY) : nY(bY, QY)))
    }

    function aY(YY) {
      return YY.textDirectionAt(YY.state.selection.main.head) == BY.f.LTR
    }
    const XY = YY => MY(YY, !aY(YY)),
      TY = YY => MY(YY, aY(YY));

    function RY(YY, QY) {
      return sY(YY, (bY => bY.empty ? YY.moveByGroup(bY, QY) : nY(bY, QY)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function SY(YY, QY, bY) {
      if (QY.type.prop(bY)) return !0;
      let lY = QY.to - QY.from;
      return lY && (lY > 2 || /[^\s,.;:]/.test(YY.sliceDoc(QY.from, QY.to))) || QY.firstChild
    }

    function JY(YY, QY, bY) {
      let lY, HY, vY = (0, VY.fb)(YY).resolveInner(QY.head),
        BY = bY ? yY.l.closedBy : yY.l.openedBy;
      for (let qY = QY.head;;) {
        let QY = bY ? vY.childAfter(qY) : vY.childBefore(qY);
        if (!QY) break;
        SY(YY, QY, BY) ? vY = QY : qY = bY ? QY.to : QY.from
      }
      return HY = vY.type.prop(BY) && (lY = bY ? (0, VY.Z)(YY, vY.from, 1) : (0, VY.Z)(YY, vY.to, -1)) && lY.matched ? bY ? lY.end.to : lY.end.from : bY ? vY.to : vY.from, qY.k.cursor(HY, bY ? -1 : 1)
    }

    function kY(YY, QY) {
      return sY(YY, (bY => {
        if (!bY.empty) return nY(bY, QY);
        let lY = YY.moveVertically(bY, QY);
        return lY.head != bY.head ? lY : YY.moveToLineBoundary(bY, QY)
      }))
    }
    const YQ = YY => kY(YY, !1),
      QQ = YY => kY(YY, !0);

    function bQ(YY) {
      let QY, bY = YY.scrollDOM.clientHeight < YY.scrollDOM.scrollHeight - 2,
        lY = 0,
        HY = 0;
      if (bY) {
        for (let QY of YY.state.facet(BY.i.scrollMargins)) {
          let bY = QY(YY);
          (null === bY || void 0 === bY ? void 0 : bY.top) && (lY = Math.max(null === bY || void 0 === bY ? void 0 : bY.top, lY)), (null === bY || void 0 === bY ? void 0 : bY.bottom) && (HY = Math.max(null === bY || void 0 === bY ? void 0 : bY.bottom, HY))
        }
        QY = YY.scrollDOM.clientHeight - lY - HY
      } else QY = (YY.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: lY,
        marginBottom: HY,
        selfScroll: bY,
        height: Math.max(YY.defaultLineHeight, QY - 5)
      }
    }

    function lQ(YY, QY) {
      let bY, lY = bQ(YY),
        {
          state: HY
        } = YY,
        vY = NY(HY.selection, (bY => bY.empty ? YY.moveVertically(bY, QY, lY.height) : nY(bY, QY)));
      if (vY.eq(HY.selection)) return !1;
      if (lY.selfScroll) {
        let QY = YY.coordsAtPos(HY.selection.main.head),
          qY = YY.scrollDOM.getBoundingClientRect(),
          VY = qY.top + lY.marginTop,
          yY = qY.bottom - lY.marginBottom;
        QY && QY.top > VY && QY.bottom < yY && (bY = BY.i.scrollIntoView(vY.main.head, {
          y: "start",
          yMargin: QY.top - VY
        }))
      }
      return YY.dispatch(IY(HY, vY), {
        effects: bY
      }), !0
    }
    const HQ = YY => lQ(YY, !1),
      vQ = YY => lQ(YY, !0);

    function qQ(YY, QY, bY) {
      let lY = YY.lineBlockAt(QY.head),
        HY = YY.moveToLineBoundary(QY, bY);
      if (HY.head == QY.head && HY.head != (bY ? lY.to : lY.from) && (HY = YY.moveToLineBoundary(QY, bY, !1)), !bY && HY.head == lY.from && lY.length) {
        let bY = /^\s*/.exec(YY.state.sliceDoc(lY.from, Math.min(lY.from + 100, lY.to)))[0].length;
        bY && QY.head != lY.from + bY && (HY = qY.k.cursor(lY.from + bY))
      }
      return HY
    }

    function BQ(YY, QY, bY) {
      let lY = !1,
        HY = NY(YY.selection, (QY => {
          let HY = (0, VY.Z)(YY, QY.head, -1) || (0, VY.Z)(YY, QY.head, 1) || QY.head > 0 && (0, VY.Z)(YY, QY.head - 1, 1) || QY.head < YY.doc.length && (0, VY.Z)(YY, QY.head + 1, -1);
          if (!HY || !HY.end) return QY;
          lY = !0;
          let vY = HY.start.from == QY.head ? HY.end.to : HY.end.from;
          return bY ? qY.k.range(QY.anchor, vY) : qY.k.cursor(vY)
        }));
      return !!lY && (QY(IY(YY, HY)), !0)
    }

    function VQ(YY, QY) {
      let bY = NY(YY.state.selection, (YY => {
        let bY = QY(YY);
        return qY.k.range(YY.anchor, bY.head, bY.goalColumn, bY.bidiLevel || void 0, bY.assoc)
      }));
      return !bY.eq(YY.state.selection) && (YY.dispatch(IY(YY.state, bY)), !0)
    }

    function yQ(YY, QY) {
      return VQ(YY, (bY => YY.moveByChar(bY, QY)))
    }
    const pQ = YY => yQ(YY, !aY(YY)),
      ZQ = YY => yQ(YY, aY(YY));

    function fQ(YY, QY) {
      return VQ(YY, (bY => YY.moveByGroup(bY, QY)))
    }

    function CQ(YY, QY) {
      return VQ(YY, (bY => YY.moveVertically(bY, QY)))
    }
    const oQ = YY => CQ(YY, !1),
      FQ = YY => CQ(YY, !0);

    function xQ(YY, QY) {
      return VQ(YY, (bY => YY.moveVertically(bY, QY, bQ(YY).height)))
    }
    const KQ = YY => xQ(YY, !1),
      eQ = YY => xQ(YY, !0),
      DQ = YY => {
        let {
          state: QY,
          dispatch: bY
        } = YY;
        return bY(IY(QY, {
          anchor: 0
        })), !0
      },
      GQ = YY => {
        let {
          state: QY,
          dispatch: bY
        } = YY;
        return bY(IY(QY, {
          anchor: QY.doc.length
        })), !0
      },
      AQ = YY => {
        let {
          state: QY,
          dispatch: bY
        } = YY;
        return bY(IY(QY, {
          anchor: QY.selection.main.anchor,
          head: 0
        })), !0
      },
      LQ = YY => {
        let {
          state: QY,
          dispatch: bY
        } = YY;
        return bY(IY(QY, {
          anchor: QY.selection.main.anchor,
          head: QY.doc.length
        })), !0
      };

    function mQ(YY, QY) {
      let {
        state: bY
      } = YY, lY = bY.selection, HY = bY.selection.TZ.slice();
      for (let vY of bY.selection.TZ) {
        let lY = bY.doc.lineAt(vY.head);
        if (QY ? lY.to < YY.state.doc.length : lY.from > 0)
          for (let bY = vY;;) {
            let vY = YY.moveVertically(bY, QY);
            if (vY.head < lY.from || vY.head > lY.to) {
              HY.some((YY => YY.head == vY.head)) || HY.push(vY);
              break
            }
            if (vY.head == bY.head) break;
            bY = vY
          }
      }
      return HY.length != lY.TZ.length && (YY.dispatch(IY(bY, qY.k.create(HY, HY.length - 1))), !0)
    }

    function PQ(YY, QY) {
      if (YY.state.readOnly) return !1;
      let bY = "delete.selection",
        {
          state: lY
        } = YY,
        HY = lY.changeByRange((lY => {
          let {
            from: HY,
            to: vY
          } = lY;
          if (HY == vY) {
            let qY = QY(lY);
            qY < HY ? (bY = "delete.backward", qY = rQ(YY, qY, !1)) : qY > HY && (bY = "delete.forward", qY = rQ(YY, qY, !0)), HY = Math.min(HY, qY), vY = Math.max(vY, qY)
          } else HY = rQ(YY, HY, !1), vY = rQ(YY, vY, !0);
          return HY == vY ? {
            range: lY
          } : {
            changes: {
              from: HY,
              to: vY
            },
            range: qY.k.cursor(HY, HY < lY.head ? -1 : 1)
          }
        }));
      return !HY.changes.empty && (YY.dispatch(lY.update(HY, {
        scrollIntoView: !0,
        userEvent: bY,
        effects: "delete.selection" == bY ? BY.i.announce.of(lY.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function rQ(YY, QY, bY) {
      if (YY instanceof BY.i)
        for (let lY of YY.state.facet(BY.i.atomicRanges).map((QY => QY(YY)))) lY.between(QY, QY, ((YY, lY) => {
          YY < QY && lY > QY && (QY = bY ? lY : YY)
        }));
      return QY
    }
    const jQ = (YY, QY, bY) => PQ(YY, (lY => {
        let HY, vY, BY = lY.from,
          {
            state: yY
          } = YY,
          pY = yY.doc.lineAt(BY);
        if (bY && !QY && BY > pY.from && BY < pY.from + 200 && !/[^ \t]/.test(HY = pY.text.slice(0, BY - pY.from))) {
          if ("\t" == HY[HY.length - 1]) return BY - 1;
          let YY = (0, qY.W)(HY, yY.tabSize) % (0, VY.H)(yY) || (0, VY.H)(yY);
          for (let QY = 0; QY < YY && " " == HY[HY.length - 1 - QY]; QY++) BY--;
          vY = BY
        } else vY = (0, qY.X)(pY.text, BY - pY.from, QY, QY) + pY.from, vY == BY && pY.number != (QY ? yY.doc.lines : 1) ? vY += QY ? 1 : -1 : !QY && /[\ufe00-\ufe0f]/.test(pY.text.slice(vY - pY.from, BY - pY.from)) && (vY = (0, qY.X)(pY.text, vY - pY.from, !1, !1) + pY.from);
        return vY
      })),
      cQ = YY => jQ(YY, !1, !0),
      hQ = YY => jQ(YY, !0, !1),
      wQ = (YY, QY) => PQ(YY, (bY => {
        let lY = bY.head,
          {
            state: HY
          } = YY,
          vY = HY.doc.lineAt(lY),
          BY = HY.charCategorizer(lY);
        for (let YY = null;;) {
          if (lY == (QY ? vY.to : vY.from)) {
            lY == bY.head && vY.number != (QY ? HY.doc.lines : 1) && (lY += QY ? 1 : -1);
            break
          }
          let VY = (0, qY.X)(vY.text, lY - vY.from, QY) + vY.from,
            yY = vY.text.slice(Math.min(lY, VY) - vY.from, Math.max(lY, VY) - vY.from),
            pY = BY(yY);
          if (null != YY && pY != YY) break;
          " " == yY && lY == bY.head || (YY = pY), lY = VY
        }
        return lY
      })),
      dQ = YY => wQ(YY, !1);

    function gQ(YY) {
      let QY = [],
        bY = -1;
      for (let lY of YY.selection.TZ) {
        let HY = YY.doc.lineAt(lY.from),
          vY = YY.doc.lineAt(lY.to);
        if (lY.empty || lY.to != vY.from || (vY = YY.doc.lineAt(lY.to - 1)), bY >= HY.number) {
          let YY = QY[QY.length - 1];
          YY.to = vY.to, YY.TZ.push(lY)
        } else QY.push({
          from: HY.from,
          to: vY.to,
          TZ: [lY]
        });
        bY = vY.number + 1
      }
      return QY
    }

    function zQ(YY, QY, bY) {
      if (YY.readOnly) return !1;
      let lY = [],
        HY = [];
      for (let vY of gQ(YY)) {
        if (bY ? vY.to == YY.doc.length : 0 == vY.from) continue;
        let QY = YY.doc.lineAt(bY ? vY.to + 1 : vY.from - 1),
          BY = QY.length + 1;
        if (bY) {
          lY.push({
            from: vY.to,
            to: QY.to
          }, {
            from: vY.from,
            insert: QY.text + YY.lineBreak
          });
          for (let QY of vY.TZ) HY.push(qY.k.range(Math.min(YY.doc.length, QY.anchor + BY), Math.min(YY.doc.length, QY.head + BY)))
        } else {
          lY.push({
            from: QY.from,
            to: vY.from
          }, {
            from: vY.to,
            insert: YY.lineBreak + QY.text
          });
          for (let YY of vY.TZ) HY.push(qY.k.range(YY.anchor - BY, YY.head - BY))
        }
      }
      return !!lY.length && (QY(YY.update({
        changes: lY,
        scrollIntoView: !0,
        selection: qY.k.create(HY, YY.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function iQ(YY, QY, bY) {
      if (YY.readOnly) return !1;
      let lY = [];
      for (let vY of gQ(YY)) bY ? lY.push({
        from: vY.from,
        insert: YY.doc.slice(vY.from, vY.to) + YY.lineBreak
      }) : lY.push({
        from: vY.to,
        insert: YY.lineBreak + YY.doc.slice(vY.from, vY.to)
      });
      let HY = YY.changes(lY);
      return QY(YY.update({
        changes: HY,
        selection: YY.selection.map(HY, bY ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const uQ = OQ(!1);

    function OQ(YY) {
      return QY => {
        let {
          state: bY,
          dispatch: lY
        } = QY;
        if (bY.readOnly) return !1;
        let HY = bY.changeByRange((QY => {
          let {
            from: lY,
            to: HY
          } = QY, vY = bY.doc.lineAt(lY), BY = !YY && lY == HY && function(YY, QY) {
            if (/\(\)|\[\]|\{\}/.test(YY.sliceDoc(QY - 1, QY + 1))) return {
              from: QY,
              to: QY
            };
            let bY, lY = (0, VY.fb)(YY).resolveInner(QY),
              HY = lY.childBefore(QY),
              vY = lY.childAfter(QY);
            return HY && vY && HY.to <= QY && vY.from >= QY && (bY = HY.type.prop(yY.l.closedBy)) && bY.indexOf(vY.name) > -1 && YY.doc.lineAt(HY.to).from == YY.doc.lineAt(vY.from).from && !/\S/.test(YY.sliceDoc(HY.to, vY.from)) ? {
              from: HY.to,
              to: vY.from
            } : null
          }(bY, lY);
          YY && (lY = HY = (HY <= vY.to ? vY : bY.doc.lineAt(HY)).to);
          let pY = new VY.c(bY, {
              simulateBreak: lY,
              simulateDoubleBreak: !!BY
            }),
            ZY = (0, VY.K)(pY, lY);
          for (null == ZY && (ZY = (0, qY.W)(/^\s*/.exec(bY.doc.lineAt(lY).text)[0], bY.tabSize)); HY < vY.to && /\s/.test(vY.text[HY - vY.from]);) HY++;
          BY ? ({
            from: lY,
            to: HY
          } = BY) : lY > vY.from && lY < vY.from + 100 && !/\S/.test(vY.text.slice(0, lY)) && (lY = vY.from);
          let fY = ["", (0, VY.R)(bY, ZY)];
          return BY && fY.push((0, VY.R)(bY, pY.lineIndent(vY.from, -1))), {
            changes: {
              from: lY,
              to: HY,
              insert: qY.H.of(fY)
            },
            range: qY.k.cursor(lY + 1 + fY[1].length)
          }
        }));
        return lY(bY.update(HY, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function WQ(YY, QY) {
      let bY = -1;
      return YY.changeByRange((lY => {
        let HY = [];
        for (let qY = lY.from; qY <= lY.to;) {
          let vY = YY.doc.lineAt(qY);
          vY.number > bY && (lY.empty || lY.to > vY.from) && (QY(vY, HY, lY), bY = vY.number), qY = vY.to + 1
        }
        let vY = YY.changes(HY);
        return {
          changes: HY,
          range: qY.k.range(vY.mapPos(lY.anchor, 1), vY.mapPos(lY.head, 1))
        }
      }))
    }
    const tQ = YY => {
        let {
          state: QY,
          dispatch: bY
        } = YY;
        return !QY.readOnly && (bY(QY.update(WQ(QY, ((YY, bY) => {
          bY.push({
            from: YY.from,
            insert: QY.facet(VY.V)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      EQ = YY => {
        let {
          state: QY,
          dispatch: bY
        } = YY;
        return !QY.readOnly && (bY(QY.update(WQ(QY, ((YY, bY) => {
          let lY = /^\s*/.exec(YY.text)[0];
          if (!lY) return;
          let HY = (0, qY.W)(lY, QY.tabSize),
            vY = 0,
            BY = (0, VY.R)(QY, Math.max(0, HY - (0, VY.H)(QY)));
          for (; vY < lY.length && vY < BY.length && lY.charCodeAt(vY) == BY.charCodeAt(vY);) vY++;
          bY.push({
            from: YY.from + vY,
            to: YY.from + lY.length,
            insert: BY.slice(vY)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      UQ = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: YY => sY(YY, (QY => JY(YY.state, QY, !aY(YY)))),
        shift: YY => VQ(YY, (QY => JY(YY.state, QY, !aY(YY))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: YY => sY(YY, (QY => JY(YY.state, QY, aY(YY)))),
        shift: YY => VQ(YY, (QY => JY(YY.state, QY, aY(YY))))
      }, {
        key: "Alt-ArrowUp",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY;
          return zQ(QY, bY, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY;
          return iQ(QY, bY, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY;
          return zQ(QY, bY, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY;
          return iQ(QY, bY, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: YY => mQ(YY, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: YY => mQ(YY, !0)
      }, {
        key: "Escape",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY, lY = QY.selection, HY = null;
          return lY.TZ.length > 1 ? HY = qY.k.create([lY.main]) : lY.main.empty || (HY = qY.k.create([qY.k.cursor(lY.main.head)])), !!HY && (bY(IY(QY, HY)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: OQ(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY, lY = gQ(QY).map((YY => {
            let {
              from: bY,
              to: lY
            } = YY;
            return qY.k.range(bY, Math.min(lY + 1, QY.doc.length))
          }));
          return bY(QY.update({
            selection: qY.k.create(lY),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY, lY = NY(QY.selection, (YY => {
            let bY = (0, VY.fb)(QY),
              lY = bY.resolveStack(YY.from, 1);
            if (YY.empty) {
              let QY = bY.resolveStack(YY.from, -1);
              QY.node.from >= lY.node.from && QY.node.to <= lY.node.to && (lY = QY)
            }
            for (let QY = lY; QY; QY = QY.next) {
              let {
                node: bY
              } = QY;
              if ((bY.from < YY.from && bY.to >= YY.to || bY.to > YY.to && bY.from <= YY.from) && QY.next) return qY.k.range(bY.to, bY.from)
            }
            return YY
          }));
          return !lY.eq(QY.selection) && (bY(IY(QY, lY)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: EQ
      }, {
        key: "Mod-]",
        run: tQ
      }, {
        key: "Mod-Alt-\\",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY;
          if (QY.readOnly) return !1;
          let lY = Object.create(null),
            HY = new VY.c(QY, {
              overrideIndentation: YY => {
                let QY = lY[YY];
                return null == QY ? -1 : QY
              }
            }),
            vY = WQ(QY, ((YY, bY, vY) => {
              let qY = (0, VY.K)(HY, YY.from);
              if (null == qY) return;
              /\S/.test(YY.text) || (qY = 0);
              let BY = /^\s*/.exec(YY.text)[0],
                yY = (0, VY.R)(QY, qY);
              (BY != yY || vY.from < YY.from + BY.length) && (lY[YY.from] = qY, bY.push({
                from: YY.from,
                to: YY.from + BY.length,
                insert: yY
              }))
            }));
          return vY.changes.empty || bY(QY.update(vY, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: YY => {
          if (YY.state.readOnly) return !1;
          let {
            state: QY
          } = YY, bY = QY.changes(gQ(QY).map((YY => {
            let {
              from: bY,
              to: lY
            } = YY;
            return bY > 0 ? bY-- : lY < QY.doc.length && lY++, {
              from: bY,
              to: lY
            }
          }))), lY = NY(QY.selection, (QY => {
            let bY;
            if (YY.lineWrapping) {
              let lY = YY.lineBlockAt(QY.head),
                HY = YY.coordsAtPos(QY.head, QY.assoc || 1);
              HY && (bY = lY.bottom + YY.documentTop - HY.bottom + YY.defaultLineHeight / 2)
            }
            return YY.moveVertically(QY, !0, bY)
          })).map(bY);
          return YY.dispatch({
            changes: bY,
            selection: lY,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY;
          return BQ(QY, bY, !1)
        }
      }, {
        key: "Mod-/",
        run: YY => {
          let {
            state: QY
          } = YY, bY = QY.doc.lineAt(QY.selection.main.from), lY = oY(YY.state, bY.from);
          return lY.line ? ZY(YY) : !!lY.block && CY(YY)
        }
      }, {
        key: "Alt-A",
        run: fY
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: YY => (YY.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: XY,
        shift: pQ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: YY => RY(YY, !aY(YY)),
        shift: YY => fQ(YY, !aY(YY)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: YY => sY(YY, (QY => qQ(YY, QY, !aY(YY)))),
        shift: YY => VQ(YY, (QY => qQ(YY, QY, !aY(YY)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: TY,
        shift: ZQ,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: YY => RY(YY, aY(YY)),
        shift: YY => fQ(YY, aY(YY)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: YY => sY(YY, (QY => qQ(YY, QY, aY(YY)))),
        shift: YY => VQ(YY, (QY => qQ(YY, QY, aY(YY)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: YQ,
        shift: oQ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: DQ,
        shift: AQ
      }, {
        mac: "Ctrl-ArrowUp",
        run: HQ,
        shift: KQ
      }, {
        key: "ArrowDown",
        run: QQ,
        shift: FQ,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: GQ,
        shift: LQ
      }, {
        mac: "Ctrl-ArrowDown",
        run: vQ,
        shift: eQ
      }, {
        key: "PageUp",
        run: HQ,
        shift: KQ
      }, {
        key: "PageDown",
        run: vQ,
        shift: eQ
      }, {
        key: "Home",
        run: YY => sY(YY, (QY => qQ(YY, QY, !1))),
        shift: YY => VQ(YY, (QY => qQ(YY, QY, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: DQ,
        shift: AQ
      }, {
        key: "End",
        run: YY => sY(YY, (QY => qQ(YY, QY, !0))),
        shift: YY => VQ(YY, (QY => qQ(YY, QY, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: GQ,
        shift: LQ
      }, {
        key: "Enter",
        run: uQ,
        shift: uQ
      }, {
        key: "Mod-a",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY;
          return bY(QY.update({
            selection: {
              anchor: 0,
              head: QY.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: cQ,
        shift: cQ,
        preventDefault: !0
      }, {
        key: "Delete",
        run: hQ,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: dQ,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: YY => wQ(YY, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: YY => PQ(YY, (QY => {
          let bY = YY.moveToLineBoundary(QY, !1).head;
          return QY.head > bY ? bY : Math.max(0, QY.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: YY => PQ(YY, (QY => {
          let bY = YY.moveToLineBoundary(QY, !0).head;
          return QY.head < bY ? bY : Math.min(YY.state.doc.length, QY.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: XY,
        shift: pQ,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: TY,
        shift: ZQ
      }, {
        key: "Ctrl-p",
        run: YQ,
        shift: oQ
      }, {
        key: "Ctrl-n",
        run: QQ,
        shift: FQ
      }, {
        key: "Ctrl-a",
        run: YY => sY(YY, (QY => qY.k.cursor(YY.lineBlockAt(QY.head).from, 1))),
        shift: YY => VQ(YY, (QY => qY.k.cursor(YY.lineBlockAt(QY.head).from)))
      }, {
        key: "Ctrl-e",
        run: YY => sY(YY, (QY => qY.k.cursor(YY.lineBlockAt(QY.head).to, -1))),
        shift: YY => VQ(YY, (QY => qY.k.cursor(YY.lineBlockAt(QY.head).to)))
      }, {
        key: "Ctrl-d",
        run: hQ
      }, {
        key: "Ctrl-h",
        run: cQ
      }, {
        key: "Ctrl-k",
        run: YY => PQ(YY, (QY => {
          let bY = YY.lineBlockAt(QY.head).to;
          return QY.head < bY ? bY : Math.min(YY.state.doc.length, QY.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: dQ
      }, {
        key: "Ctrl-o",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY;
          if (QY.readOnly) return !1;
          let lY = QY.changeByRange((YY => ({
            changes: {
              from: YY.from,
              to: YY.to,
              insert: qY.H.of(["", ""])
            },
            range: qY.k.cursor(YY.from)
          })));
          return bY(QY.update(lY, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: YY => {
          let {
            state: QY,
            dispatch: bY
          } = YY;
          if (QY.readOnly) return !1;
          let lY = QY.changeByRange((YY => {
            if (!YY.empty || 0 == YY.from || YY.from == QY.doc.length) return {
              range: YY
            };
            let bY = YY.from,
              lY = QY.doc.lineAt(bY),
              HY = bY == lY.from ? bY - 1 : (0, qY.X)(lY.text, bY - lY.from, !1) + lY.from,
              vY = bY == lY.to ? bY + 1 : (0, qY.X)(lY.text, bY - lY.from, !0) + lY.from;
            return {
              changes: {
                from: HY,
                to: vY,
                insert: QY.doc.slice(bY, vY).append(QY.doc.slice(HY, bY))
              },
              range: qY.k.cursor(vY)
            }
          }));
          return !lY.changes.empty && (bY(QY.update(lY, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: vQ
      }].map((YY => ({
        mac: YY.key,
        run: YY.run,
        shift: YY.shift
      }))))),
      NQ = {
        key: "Tab",
        run: tQ,
        shift: EQ
      };
    var IQ = bY(54846),
      sQ = bY(54795),
      nQ = bY(54848),
      MQ = function(YY) {
        void 0 === YY && (YY = {});
        var {
          crosshairCursor: QY = !1
        } = YY, bY = [];
        !1 !== YY.closeBracketsKeymap && (bY = bY.concat(sQ.g)), !1 !== YY.defaultKeymap && (bY = bY.concat(UQ)), !1 !== YY.searchKeymap && (bY = bY.concat(IQ.f)), !1 !== YY.historyKeymap && (bY = bY.concat(UY)), !1 !== YY.foldKeymap && (bY = bY.concat(VY.A)), !1 !== YY.completionKeymap && (bY = bY.concat(sQ.n)), !1 !== YY.lintKeymap && (bY = bY.concat(nQ.e));
        var lY = [];
        return !1 !== YY.lineNumbers && lY.push((0, BY.T)()), !1 !== YY.highlightActiveLineGutter && lY.push((0, BY.H)()), !1 !== YY.highlightSpecialChars && lY.push((0, BY.M)()), !1 !== YY.history && lY.push(function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [LY, AY.of(YY), BY.i.domEventHandlers({
            beforeinput(YY, QY) {
              let bY = "historyUndo" == YY.inputType ? PY : "historyRedo" == YY.inputType ? rY : null;
              return !!bY && (YY.preventDefault(), bY(QY))
            }
          })]
        }()), !1 !== YY.foldGutter && lY.push((0, VY.t)()), !1 !== YY.drawSelection && lY.push((0, BY.v)()), !1 !== YY.dropCursor && lY.push((0, BY.y)()), !1 !== YY.allowMultipleSelections && lY.push(qY.o.allowMultipleSelections.of(!0)), !1 !== YY.indentOnInput && lY.push((0, VY.P)()), !1 !== YY.syntaxHighlighting && lY.push((0, VY.cb)(VY.l, {
          fallback: !0
        })), !1 !== YY.bracketMatching && lY.push((0, VY.j)()), !1 !== YY.closeBrackets && lY.push((0, sQ.h)()), !1 !== YY.autocompletion && lY.push((0, sQ.e)()), !1 !== YY.rectangularSelection && lY.push((0, BY._)()), !1 !== QY && lY.push((0, BY.t)()), !1 !== YY.highlightActiveLine && lY.push((0, BY.L)()), !1 !== YY.highlightSelectionMatches && lY.push((0, IQ.e)()), YY.tabSize && "number" === typeof YY.tabSize && lY.push(VY.V.of(" ".repeat(YY.tabSize))), lY.concat([BY.Q.of(bY.flat())]).filter(Boolean)
      },
      aQ = bY(54832);
    const XQ = "#e5c07b",
      TQ = "#e06c75",
      RQ = "#56b6c2",
      SQ = "#ffffff",
      JQ = "#abb2bf",
      kQ = "#7d8799",
      Yb = "#61afef",
      Qb = "#98c379",
      bb = "#d19a66",
      lb = "#c678dd",
      Hb = "#21252b",
      vb = "#2c313a",
      qb = "#282c34",
      Bb = "#353a42",
      Vb = "#3E4451",
      yb = "#528bff",
      pb = BY.i.theme({
        "&": {
          color: JQ,
          backgroundColor: qb
        },
        ".cm-content": {
          caretColor: yb
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: yb
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Vb
        },
        ".cm-panels": {
          backgroundColor: Hb,
          color: JQ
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
          backgroundColor: qb,
          color: kQ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: vb
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Bb
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Bb,
          borderBottomColor: Bb
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: vb,
            color: JQ
          }
        }
      }, {
        dark: !0
      }),
      Zb = VY.b.define([{
        tag: aQ.g.keyword,
        color: lb
      }, {
        tag: [aQ.g.name, aQ.g.deleted, aQ.g.character, aQ.g.propertyName, aQ.g.macroName],
        color: TQ
      }, {
        tag: [aQ.g.function(aQ.g.variableName), aQ.g.labelName],
        color: Yb
      }, {
        tag: [aQ.g.color, aQ.g.constant(aQ.g.name), aQ.g.standard(aQ.g.name)],
        color: bb
      }, {
        tag: [aQ.g.definition(aQ.g.name), aQ.g.separator],
        color: JQ
      }, {
        tag: [aQ.g.typeName, aQ.g.className, aQ.g.number, aQ.g.changed, aQ.g.annotation, aQ.g.modifier, aQ.g.self, aQ.g.namespace],
        color: XQ
      }, {
        tag: [aQ.g.operator, aQ.g.operatorKeyword, aQ.g.url, aQ.g.escape, aQ.g.regexp, aQ.g.link, aQ.g.special(aQ.g.string)],
        color: RQ
      }, {
        tag: [aQ.g.meta, aQ.g.comment],
        color: kQ
      }, {
        tag: aQ.g.strong,
        fontWeight: "bold"
      }, {
        tag: aQ.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: aQ.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: aQ.g.link,
        color: kQ,
        textDecoration: "underline"
      }, {
        tag: aQ.g.heading,
        fontWeight: "bold",
        color: TQ
      }, {
        tag: [aQ.g.atom, aQ.g.bool, aQ.g.special(aQ.g.variableName)],
        color: bb
      }, {
        tag: [aQ.g.processingInstruction, aQ.g.string, aQ.g.inserted],
        color: Qb
      }, {
        tag: aQ.g.invalid,
        color: SQ
      }]),
      fb = [pb, (0, VY.cb)(Zb)];
    var Cb = BY.i.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class ob {
      constructor(YY, QY) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = QY, this.timeoutMS = QY, this.callbacks.push(YY)
      }
      AZ() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var YY = this.callbacks.slice();
          this.callbacks.length = 0, YY.forEach((YY => {
            try {
              YY()
            } catch (QY) {
              console.error("TimeoutLatch callback error:", QY)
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
    class Fb {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(YY) {
        this.latches.add(YY), this.start()
      }
      remove(YY) {
        this.latches.delete(YY), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((YY => {
            YY.AZ(), YY.isDone && this.remove(YY)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var xb = null,
      Kb = qY.d.define(),
      eb = [];

    function Db(YY) {
      var {
        value: QY,
        selection: bY,
        onChange: lY,
        onStatistics: HY,
        onCreateEditor: VY,
        onUpdate: yY,
        extensions: pY = eb,
        autoFocus: ZY,
        theme: fY = "light",
        height: CY = null,
        minHeight: oY = null,
        maxHeight: FY = null,
        width: xY = null,
        minWidth: KY = null,
        maxWidth: eY = null,
        placeholder: DY = "",
        editable: GY = !0,
        readOnly: AY = !1,
        indentWithTab: LY = !0,
        basicSetup: mY = !0,
        root: PY,
        initialState: rY
      } = YY, [jY, cY] = (0, vY.useState)(), [hY, wY] = (0, vY.useState)(), [dY, gY] = (0, vY.useState)(), zY = (0, vY.useState)((() => ({
        current: null
      })))[0], iY = (0, vY.useState)((() => ({
        current: null
      })))[0], uY = BY.i.theme({
        "&": {
          height: CY,
          minHeight: oY,
          maxHeight: FY,
          width: xY,
          minWidth: KY,
          maxWidth: eY
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), OY = BY.i.updateListener.of((YY => {
        if (YY.docChanged && "function" === typeof lY && !YY.transactions.some((YY => YY.annotation(Kb)))) {
          zY.current ? zY.current.reset() : (zY.current = new ob((() => {
            if (iY.current) {
              var YY = iY.current;
              iY.current = null, YY()
            }
            zY.current = null
          }), 200), ("undefined" === typeof window ? new Fb : (xb || (xb = new Fb), xb)).add(zY.current));
          var QY = YY.state.doc.toString();
          lY(QY, YY)
        }
        HY && HY((YY => ({
          line: YY.state.doc.lineAt(YY.state.selection.main.from),
          lineCount: YY.state.doc.lines,
          lineBreak: YY.state.lineBreak,
          length: YY.state.doc.length,
          readOnly: YY.state.readOnly,
          tabSize: YY.state.tabSize,
          selection: YY.state.selection,
          selectionAsSingle: YY.state.selection.asSingle().main,
          TZ: YY.state.selection.TZ,
          selectionCode: YY.state.sliceDoc(YY.state.selection.main.from, YY.state.selection.main.to),
          selections: YY.state.selection.TZ.map((QY => YY.state.sliceDoc(QY.from, QY.to))),
          selectedText: YY.state.selection.TZ.some((YY => !YY.empty))
        }))(YY))
      })), WY = function(YY) {
        void 0 === YY && (YY = {});
        var {
          indentWithTab: QY = !0,
          editable: bY = !0,
          readOnly: lY = !1,
          theme: HY = "light",
          placeholder: vY = "",
          basicSetup: VY = !0
        } = YY, yY = [];
        switch (QY && yY.unshift(BY.Q.of([NQ])), VY && ("boolean" === typeof VY ? yY.unshift(MQ()) : yY.unshift(MQ(VY))), vY && yY.unshift((0, BY.Y)(vY)), HY) {
          case "light":
            yY.push(Cb);
            break;
          case "dark":
            yY.push(fb);
            break;
          case "none":
            break;
          default:
            yY.push(HY)
        }
        return !1 === bY && yY.push(BY.i.editable.of(!1)), lY && yY.push(qY.o.readOnly.of(!0)), [...yY]
      }({
        theme: fY,
        editable: GY,
        readOnly: AY,
        placeholder: DY,
        indentWithTab: LY,
        basicSetup: mY
      }), tY = [OY, uY, ...WY];
      return yY && "function" === typeof yY && tY.push(BY.i.updateListener.of(yY)), tY = tY.concat(pY), (0, vY.useLayoutEffect)((() => {
        if (jY && !dY) {
          var YY = {
              doc: QY,
              selection: bY,
              extensions: tY
            },
            lY = rY ? qY.o.fromJSON(rY.json, YY, rY.fields) : qY.o.create(YY);
          if (gY(lY), !hY) {
            var HY = new BY.i({
              state: lY,
              parent: jY,
              root: PY
            });
            wY(HY), VY && VY(HY, lY)
          }
        }
        return () => {
          hY && (gY(void 0), wY(void 0))
        }
      }), [jY, dY]), (0, vY.useEffect)((() => {
        YY.container && cY(YY.container)
      }), [YY.container]), (0, vY.useEffect)((() => () => {
        hY && (hY.destroy(), wY(void 0)), zY.current && (zY.current.cancel(), zY.current = null)
      }), [hY]), (0, vY.useEffect)((() => {
        ZY && hY && hY.focus()
      }), [ZY, hY]), (0, vY.useEffect)((() => {
        hY && hY.dispatch({
          effects: qY.F.reconfigure.of(tY)
        })
      }), [fY, pY, CY, oY, FY, xY, KY, eY, DY, GY, AY, LY, mY, lY, yY]), (0, vY.useEffect)((() => {
        if (void 0 !== QY) {
          var YY = hY ? hY.state.doc.toString() : "";
          if (hY && QY !== YY) {
            var bY = () => {
              hY && QY !== hY.state.doc.toString() && hY.dispatch({
                changes: {
                  from: 0,
                  to: hY.state.doc.toString().length,
                  insert: QY || ""
                },
                annotations: [Kb.of(!0)]
              })
            };
            zY.current && !zY.current.isDone ? iY.current = bY : bY()
          }
        }
      }), [QY, hY]), {
        state: dY,
        setState: gY,
        view: hY,
        setView: wY,
        container: jY,
        setContainer: cY
      }
    }
    var Gb = bY(1418),
      Ab = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Lb = (0, vY.forwardRef)(((YY, QY) => {
        var {
          className: bY,
          value: qY = "",
          selection: BY,
          extensions: VY = [],
          onChange: yY,
          onStatistics: pY,
          onCreateEditor: ZY,
          onUpdate: fY,
          autoFocus: CY,
          theme: oY = "light",
          height: FY,
          minHeight: xY,
          maxHeight: KY,
          width: eY,
          minWidth: DY,
          maxWidth: GY,
          basicSetup: AY,
          placeholder: LY,
          indentWithTab: mY,
          editable: PY,
          readOnly: rY,
          root: jY,
          initialState: cY
        } = YY, hY = (0, HY.b)(YY, Ab), wY = (0, vY.useRef)(null), {
          state: dY,
          view: gY,
          container: zY,
          setContainer: iY
        } = Db({
          root: jY,
          value: qY,
          autoFocus: CY,
          theme: oY,
          height: FY,
          minHeight: xY,
          maxHeight: KY,
          width: eY,
          minWidth: DY,
          maxWidth: GY,
          basicSetup: AY,
          placeholder: LY,
          indentWithTab: mY,
          editable: PY,
          readOnly: rY,
          selection: BY,
          onChange: yY,
          onStatistics: pY,
          onCreateEditor: ZY,
          onUpdate: fY,
          extensions: VY,
          initialState: cY
        });
        (0, vY.useImperativeHandle)(QY, (() => ({
          editor: wY.current,
          state: dY,
          view: gY
        })), [wY, zY, dY, gY]);
        var uY = (0, vY.useCallback)((YY => {
          wY.current = YY, iY(YY)
        }), [iY]);
        if ("string" !== typeof qY) throw new Error("value must be typeof string but got " + typeof qY);
        var OY = "string" === typeof oY ? "cm-theme-" + oY : "cm-theme";
        return (0, Gb.jsx)("div", (0, lY.b)({
          ref: uY,
          className: OY + (bY ? " " + bY : "")
        }, hY))
      }));
    Lb.displayName = "CodeMirror";
    const mb = Lb
  },
  54817: (YY, QY, bY) => {
    function lY() {
      var YY = arguments[0];
      "string" == typeof YY && (YY = document.createElement(YY));
      var QY = 1,
        bY = arguments[1];
      if (bY && "object" == typeof bY && null == bY.nodeType && !Array.isArray(bY)) {
        for (var lY in bY)
          if (Object.prototype.hasOwnProperty.call(bY, lY)) {
            var vY = bY[lY];
            "string" == typeof vY ? YY.setAttribute(lY, vY) : null != vY && (YY[lY] = vY)
          } QY++
      }
      for (; QY < arguments.length; QY++) HY(YY, arguments[QY]);
      return YY
    }

    function HY(YY, QY) {
      if ("string" == typeof QY) YY.appendChild(document.createTextNode(QY));
      else if (null == QY);
      else if (null != QY.nodeType) YY.appendChild(QY);
      else {
        if (!Array.isArray(QY)) throw new RangeError("Unsupported child node: " + QY);
        for (var bY = 0; bY < QY.length; bY++) HY(YY, QY[bY])
      }
    }
    bY.d(QY, {
      b: () => lY
    })
  },
  54812: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    const lY = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      HY = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      vY = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class qY {
      constructor(YY, QY) {
        this.rules = [];
        let {
          finish: bY
        } = QY || {};

        function lY(YY) {
          return /^@/.test(YY) ? [YY] : YY.split(/,\s*/)
        }

        function HY(YY, QY, vY, qY) {
          let BY = [],
            VY = /^@(\w+)\b/.exec(YY[0]),
            yY = VY && "keyframes" == VY[1];
          if (VY && null == QY) return vY.push(YY[0] + ";");
          for (let bY in QY) {
            let qY = QY[bY];
            if (/&/.test(bY)) HY(bY.split(/,\s*/).map((QY => YY.map((YY => QY.replace(/&/, YY))))).reduce(((YY, QY) => YY.concat(QY))), qY, vY);
            else if (qY && "object" == typeof qY) {
              if (!VY) throw new RangeError("The value of a property (" + bY + ") should be a primitive value.");
              HY(lY(bY), qY, BY, yY)
            } else null != qY && BY.push(bY.replace(/_.*/, "").replace(/[A-Z]/g, (YY => "-" + YY.toLowerCase())) + ": " + qY + ";")
          }(BY.length || yY) && vY.push((!bY || VY || qY ? YY : YY.map(bY)).join(", ") + " {" + BY.join(" ") + "}")
        }
        for (let vY in YY) HY(lY(vY), YY[vY], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let YY = vY[lY] || 1;
        return vY[lY] = YY + 1, "\u037c" + YY.toString(36)
      }
      static mount(YY, QY, bY) {
        let lY = YY[HY],
          vY = bY && bY.nonce;
        lY ? vY && lY.setNonce(vY) : lY = new VY(YY, vY), lY.mount(Array.isArray(QY) ? QY : [QY], YY)
      }
    }
    let BY = new Map;
    class VY {
      constructor(YY, QY) {
        let bY = YY.ownerDocument || YY,
          lY = bY.defaultView;
        if (!YY.head && YY.adoptedStyleSheets && lY.CSSStyleSheet) {
          let QY = BY.get(bY);
          if (QY) return YY[HY] = QY;
          this.sheet = new lY.CSSStyleSheet, BY.set(bY, this)
        } else this.styleTag = bY.createElement("style"), QY && this.styleTag.setAttribute("nonce", QY);
        this.modules = [], YY[HY] = this
      }
      mount(YY, QY) {
        let bY = this.sheet,
          lY = 0,
          HY = 0;
        for (let vY = 0; vY < YY.length; vY++) {
          let QY = YY[vY],
            qY = this.modules.indexOf(QY);
          if (qY < HY && qY > -1 && (this.modules.splice(qY, 1), HY--, qY = -1), -1 == qY) {
            if (this.modules.splice(HY++, 0, QY), bY)
              for (let YY = 0; YY < QY.rules.length; YY++) bY.insertRule(QY.rules[YY], lY++)
          } else {
            for (; HY < qY;) lY += this.modules[HY++].rules.length;
            lY += QY.rules.length, HY++
          }
        }
        if (bY) QY.adoptedStyleSheets.indexOf(this.sheet) < 0 && (QY.adoptedStyleSheets = [this.sheet, ...QY.adoptedStyleSheets]);
        else {
          let YY = "";
          for (let QY = 0; QY < this.modules.length; QY++) YY += this.modules[QY].getRules() + "\n";
          this.styleTag.textContent = YY;
          let bY = QY.head || QY;
          this.styleTag.parentNode != bY && bY.insertBefore(this.styleTag, bY.firstChild)
        }
      }
      setNonce(YY) {
        this.styleTag && this.styleTag.getAttribute("nonce") != YY && this.styleTag.setAttribute("nonce", YY)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);